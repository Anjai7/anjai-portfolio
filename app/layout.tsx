import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Anjai S | eJPT-Certified Penetration Tester",
  description:
    "Portfolio of Anjai S, an eJPT-certified CSE student showcasing VAPT skills, penetration testing reports, security projects, and internship-ready experience.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
