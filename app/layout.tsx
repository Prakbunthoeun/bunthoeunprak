import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Prak Bunthoeun | Full-Stack Developer",
  description:
    "The portfolio of Prak Bunthoeun — a full-stack developer focused on enterprise software, backend engineering, and AI integration.",
  applicationName: "Prak Bunthoeun Portfolio",
  openGraph: {
    title: "Prak Bunthoeun | Full-Stack Developer",
    description:
      "Enterprise software, backend engineering, and practical AI integration.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
