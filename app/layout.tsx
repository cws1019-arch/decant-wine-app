import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Decant - Your Witty Wine Companion",
  description: "Get smart wine recommendations from your acerbic but helpful wine friend",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
