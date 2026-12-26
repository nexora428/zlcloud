import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ZLCLOUD | Your Personal Cloud Workspace",
  description:
    "Windows, Ubuntu, macOS, dan Cloud Games dalam satu platform cloud workspace.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}
