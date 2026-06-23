import './globals.css';
import { Toaster } from '@/components/ui/sonner';

export const metadata = {
  title: 'Sajjan Suthar | Luxury Artist & Handicraft Studio | Bhilwara, Rajasthan',
  description: 'Award-winning artist & interior designer. Custom luxury furniture, CNC laser-cut creations, wooden sculptures, decorative art & handcrafted masterpieces. Based in Bhilwara, Rajasthan.',
  keywords: 'Artist in Rajasthan, Interior Art Designer, Handcrafted Furniture, Wooden Craft Artist, CNC Design Services, Laser Cutting Artist, Luxury Interior Decor, Custom Furniture Designer, Sajjan Suthar, Bhilwara Artist',
  openGraph: {
    title: 'Sajjan Suthar — Where Art Meets Craftsmanship',
    description: 'Luxury handcrafted creations, CNC & laser design studio.',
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
