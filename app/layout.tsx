import type { Metadata } from "next";
import "./globals.css";
import BackgroundEffect from "@/components/BackgroundEffect";

export const metadata: Metadata = {
  title: "VisualsByLior",
  description: "VisualsByLior",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <BackgroundEffect />
        {children}
      </body>
    </html>
  );
}



