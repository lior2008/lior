import type { Metadata } from "next";
import "./globals.css";
import BackgroundEffect from "@/components/BackgroundEffect";

export const metadata: Metadata = {
  title: "Video Editor Portfolio",
  description: "Professional video editing portfolio",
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



