import { Inter } from "next/font/google";
import "./globals.css";
import Header from "./components/Header";


// `Geist` / `Geist_Mono` are not provided by `next/font/google` (they're not
// Google Fonts). Replace with a known Google font (`Inter`) or host Geist
// locally and load with `next/font/local` if you need Geist specifically.
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata = {
  title: "Cortexure Blogs",
  description: "A blog platform built with Next.js and Tailwind CSS",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${inter.variable} antialiased`}>
        <Header />
        <div>
          {children}
        </div>
      </body>
    </html>
  );
}
