import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Kepenxia - Türkiye'nin İlk Hibrit Akıllı Kepenk Kontrol Sistemi",
  description: "İnternet kesilse bile çalışan, SMS tabanlı Endüstriyel IoT çözümü. Kepenk, panjur ve motorlu kapılarınızı kesintisiz ve güvenli bir şekilde kontrol edin.",
  keywords: "kepenk kontrol, akıllı kepenk, SMS kepenk, IoT kepenk, endüstriyel IoT, kepenk sistemi",
};

export default function RootLayout({ children }) {
  return (
    <html lang="tr">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
