import type { Metadata } from "next";
import { Itim } from "next/font/google";
import "./globals.css";

const itim = Itim({
  weight: "400",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Students Guard",
  description: "Student learning platform",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${itim.className} antialiased bg-[#e2dfd6]`}>
        {children}
      </body>
    </html>
  );
}