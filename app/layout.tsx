import type { Metadata } from "next";
import { Volkhov, Poppins } from "next/font/google";
import "./globals.css";

// Heading font (Figma)
const volkhov = Volkhov({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-volkhov",
});

// Paragraph/UI font
const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-poppins",
});

export const metadata: Metadata = {
  title: "Travel UI",
  description: "Jadoo Travel Landing Page",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${volkhov.variable} ${poppins.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}