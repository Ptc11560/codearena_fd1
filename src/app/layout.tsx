import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "CodeArena",
  description: "ฝึกทักษะการเขียนโปรแกรม",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="th" data-theme="dark">
      <body>{children}</body>
    </html>
  );
}