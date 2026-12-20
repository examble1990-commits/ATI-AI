import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ATI AI | منصة إدارة الإعلانات الذكية",
  description: "منصة ذكية لتحليل وإدارة الحملات الإعلانية"
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ar" dir="rtl">
      <body>{children}</body>
    </html>
  );
}
