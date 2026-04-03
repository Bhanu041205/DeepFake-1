import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "DeepfakeGuard - Detection",
  description: "Advanced AI-powered deepfake detection system to identify synthetic and manipulated video content",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
