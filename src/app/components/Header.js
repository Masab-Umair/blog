"use client";
import Link from "next/link";

export default function Header() {
  return (
    <div className="font-sans flex flex-col items-center justify-items-center gap-16">
    <div className="navmain py-6 w-full shadow-sm">
            <ul>
            <Link href={'/'}><li>Home</li></Link>
            <Link href={'/about'}><li>About</li></Link>
            <Link href={'/blog'}><li>Blog</li></Link>
            <Link href={'/contact'}><li>Contact</li></Link>
            </ul>
        </div>
        </div>

  );
}
