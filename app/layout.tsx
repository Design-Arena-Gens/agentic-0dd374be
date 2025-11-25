import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Gmail to WhatsApp Automation",
  description: "Automatically send WhatsApp messages from Gmail emails",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <body className="antialiased">{children}</body>
    </html>
  );
}
