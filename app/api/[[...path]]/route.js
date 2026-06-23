import { NextResponse } from 'next/server';
import { MongoClient } from 'mongodb';
import { v4 as uuidv4 } from 'uuid';
import { enhanceAndCrop } from '@/lib/imageProcessor';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

let client;
let db;

async function getDb() {
  if (db) return db;
  client = new MongoClient(process.env.MONGO_URL);
  await client.connect();
  const dbName = process.env.DB_NAME || 'sajjan_suthar_studio';
  db = client.db(dbName);
  return db;
}

function cors(res) {
  res.headers.set('Access-Control-Allow-Origin', '*');
  res.headers.set('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
  res.headers.set('Access-Control-Allow-Headers', 'Content-Type, Authorization');
  return res;
}

export async function OPTIONS() {
  return cors(new NextResponse(null, { status: 204 }));
}

export async function GET(request, { params }) {
  try {
    const resolved = await params;
    const path = resolved?.path || [];
    const route = path.join('/');

    if (route === '' || route === 'health') {
      return cors(NextResponse.json({ ok: true, service: 'sajjan-suthar-studio', time: new Date().toISOString() }));
    }

    if (route === 'inquiries') {
      const database = await getDb();
      const list = await database.collection('inquiries').find({}).sort({ created_at: -1 }).limit(100).toArray();
      return cors(NextResponse.json({ inquiries: list.map(({ _id, ...rest }) => rest) }));
    }

    if (route === 'works') {
      const database = await getDb();
      const list = await database.collection('works').find({}).sort({ created_at: -1 }).limit(100).toArray();
      return cors(NextResponse.json({ works: list.map(({ _id, ...rest }) => rest) }));
    }

    if (route === 'testimonials') {
      const seed = [
        { id: '1', name: 'Aarav Mehta', role: 'Interior Designer, Mumbai', text: 'Sajjan ji transformed our luxury villa with his bespoke wooden sculptures. The craftsmanship is unmatched in India.', rating: 5 },
        { id: '2', name: 'Priya Khanna', role: 'Architect, Delhi', text: 'The CNC-cut wall installation he designed for our boutique hotel became the talking point. Pure artistry.', rating: 5 },
        { id: '3', name: 'Rohan Agarwal', role: 'Hotel Owner, Udaipur', text: 'From sketch to final piece \u2014 every step was magic. Our guests photograph his furniture every single day.', rating: 5 },
        { id: '4', name: 'Meera Singh', role: 'Art Collector, Jaipur', text: 'I have collected art across Europe \u2014 Sajjan\u2019s wooden bowls rival the finest galleries in Milan.', rating: 5 },
        { id: '5', name: 'David Chen', role: 'Designer, Dubai', text: 'Shipped his custom laser-cut panels to my Dubai showroom. The detail and finish are world-class.', rating: 5 },
        { id: '6', name: 'Sanjay Kapoor', role: 'Restaurateur, Bangalore', text: 'A true artist. Patient, precise, and visionary. His pieces define the soul of our restaurant.', rating: 5 },
      ];
      return cors(NextResponse.json({ testimonials: seed }));
    }

    return cors(NextResponse.json({ error: 'Not found' }, { status: 404 }));
  } catch (e) {
    console.error('GET error', e);
    return cors(NextResponse.json({ error: e.message }, { status: 500 }));
  }
}

export async function POST(request, { params }) {
  try {
    const resolved = await params;
    const path = resolved?.path || [];
    const route = path.join('/');

    if (route === 'inquiries') {
      const body = await request.json();
      const database = await getDb();
      const doc = {
        id: uuidv4(),
        name: body.name || '',
        phone: body.phone || '',
        email: body.email || '',
        project_type: body.project_type || '',
        budget: body.budget || '',
        description: body.description || '',
        reference_url: body.reference_url || '',
        created_at: new Date().toISOString(),
        status: 'new',
      };
      await database.collection('inquiries').insertOne(doc);
      const { _id, ...clean } = doc;
      return cors(NextResponse.json({ success: true, inquiry: clean }));
    }

    if (route === 'works/upload') {
      const formData = await request.formData();
      const file = formData.get('file');
      const title = formData.get('title') || 'Untitled Work';
      const material = formData.get('material') || 'Mixed Media';
      const category = formData.get('category') || 'Wooden Crafts';
      const description = formData.get('description') || '';

      if (!file) {
        return cors(NextResponse.json({ error: 'No file provided' }, { status: 400 }));
      }

      const arrayBuffer = await file.arrayBuffer();
      const buffer = Buffer.from(arrayBuffer);

      // AI enhancement + smart cropping pipeline
      const { id, variants } = await enhanceAndCrop(buffer);

      const database = await getDb();
      const doc = {
        id,
        title: String(title),
        material: String(material),
        category: String(category),
        description: String(description),
        variants,
        original_filename: file.name,
        size_bytes: buffer.length,
        created_at: new Date().toISOString(),
      };
      await database.collection('works').insertOne(doc);
      const { _id, ...clean } = doc;
      return cors(NextResponse.json({ success: true, work: clean }));
    }

    return cors(NextResponse.json({ error: 'Not found' }, { status: 404 }));
  } catch (e) {
    console.error('POST error', e);
    return cors(NextResponse.json({ error: e.message }, { status: 500 }));
  }
}

export async function PATCH(request, { params }) {
  try {
    const resolved = await params;
    const path = resolved?.path || [];
    const route = path.join('/');

    if (route.startsWith('inquiries/')) {
      const id = route.split('/')[1];
      const body = await request.json();
      const database = await getDb();
      const update = {};
      if (body.status) update.status = body.status;
      if (body.notes !== undefined) update.notes = body.notes;
      update.updated_at = new Date().toISOString();
      await database.collection('inquiries').updateOne({ id }, { $set: update });
      return cors(NextResponse.json({ success: true }));
    }

    return cors(NextResponse.json({ error: 'Not found' }, { status: 404 }));
  } catch (e) {
    return cors(NextResponse.json({ error: e.message }, { status: 500 }));
  }
}

export async function DELETE(request, { params }) {
  try {
    const resolved = await params;
    const path = resolved?.path || [];
    const route = path.join('/');

    if (route.startsWith('works/')) {
      const id = route.split('/')[1];
      const database = await getDb();
      await database.collection('works').deleteOne({ id });
      return cors(NextResponse.json({ success: true }));
    }

    return cors(NextResponse.json({ error: 'Not found' }, { status: 404 }));
  } catch (e) {
    return cors(NextResponse.json({ error: e.message }, { status: 500 }));
  }
}
