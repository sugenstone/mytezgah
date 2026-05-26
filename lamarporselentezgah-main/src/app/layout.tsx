import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Lamar Porselen Tezgah | Estetik ve Dayanıklı Çözümler",
  description: "Lamar marka porselen mutfak ve banyo tezgahları. Çizilmeye, ısıya ve lekeye dayanıklı modern tasarımlar.",
  keywords: ["porselen tezgah", "lamar porselen", "mutfak tezgahı", "banyo bankosu", "dayanıklı tezgah"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr" suppressHydrationWarning>
      <body className={`${inter.variable} antialiased font-sans`}>
        {children}
      </body>
    </html>
  );
}
