import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AI Japanese Story Reader",
  description:
    "Learn Japanese by reading AI-generated beginner (JLPT N5) stories. Click any word to see its meaning, reading, and grammar.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-background text-foreground">
        {children}
      </body>
    </html>
  );
}
