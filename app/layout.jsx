import { Libre_Bodoni, Manrope } from "next/font/google";
import "./globals.css";

const bodoni = Libre_Bodoni({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-bodoni" });
const manrope = Manrope({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-manrope" });

export const metadata = {
  title: "Gedung Nikah — Database internal",
  description: "Database internal gedung pernikahan di Jakarta, Depok, Cibinong, dan Bogor.",
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }) {
  return (
    <html lang="id" className={`${bodoni.variable} ${manrope.variable}`} data-scroll-behavior="smooth">
      <body>{children}</body>
    </html>
  );
}
