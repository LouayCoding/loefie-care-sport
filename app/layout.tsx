import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Loefie Care & Sport | Maatschappelijk werk, sport en begeleiding in Amsterdam",
  description: "Loefie Care & Sport biedt begeleiding, ondersteuning en sportieve activiteiten voor jongeren en volwassenen in Amsterdam. Maatschappelijk werk gecombineerd met sport en educatie.",
  keywords: "maatschappelijk werk Amsterdam, sportbegeleiding, studiebegeleiding, naschoolse activiteiten, jeugdzorg, welzijn",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="nl">
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
