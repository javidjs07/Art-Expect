import './globals.css';
import { Toaster } from '@/components/ui/sonner';

export const metadata = {
  title: 'Sajjan Art Expert | सज्जन | Custom CNC, Laser, Wooden Art & Interior Studio | Bhilwara',
  description: 'Sajjan Art Expert by Sajjan K Suthar. 17 years of precision & passion in temple doors, stone art, wooden art, MDF design, ACP cutting, sculpture & artistic work. High-precision CNC & laser cutting in 18+ materials. Bhilwara, Rajasthan.',
  keywords: 'Sajjan Art Expert, Sajjan K Suthar, Artist in Rajasthan, Interior Art Designer, Handcrafted Furniture, Wooden Craft Artist, CNC Design Services, Laser Cutting Artist, Luxury Interior Decor, Custom Furniture Designer, Temple Door Bhilwara, Stone Sculpture, MDF Design, ACP Cutting, New Vision Of Interior Art',
  openGraph: {
    title: 'Sajjan Art Expert — Where Art Meets Craftsmanship',
    description: '17 years of luxury handcrafted creations, CNC & laser design studio. Bhilwara, Rajasthan.',
    type: 'website',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="dark">
      <body className="antialiased">
        {children}
        <Toaster theme="dark" position="top-center" richColors />
      </body>
    </html>
  );
}
