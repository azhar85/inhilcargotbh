import { Outfit } from "next/font/google";
import "./globals.css";

const outfit = Outfit({ 
  subsets: ["latin"],
  variable: '--font-outfit',
  display: 'swap',
});

export const metadata = {
  title: "Inhilcargo - Jasa Angkutan & Pindahan Terpercaya",
  description: "Layanan jasa angkutan barang, pindahan rumah, dan sewa truk premium, cepat, dan aman.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body className={outfit.variable}>{children}</body>
    </html>
  );
}
