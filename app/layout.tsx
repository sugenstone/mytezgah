import type { Metadata } from "next";
import { Manrope } from "next/font/google";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "MyTezgah - Porselen ve Kuvars Mutfak Tezgahları",
  description: "İstanbul'da porselen ve kuvars mutfak tezgahı imalatı. Ölçüye özel üretim, kenar detayı ve anahtar teslim montaj.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr" className={`${manrope.variable} antialiased`} suppressHydrationWarning>
      <body className="min-h-screen flex flex-col">
        {children}
      </body>
    </html>
  );
}
