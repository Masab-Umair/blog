'use client';
import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";



export default function Gridblog() {

    const [blogs, setblogs] = useState([]);
    useEffect(() => {
      fetch('/api/blogs').then((a) => {
        return a.json();
      }).then((parsed) => {
        setblogs(parsed);
      });
    }, []);
    
    // per-post content snippet is computed inside the map

    return (
      <div className="flex flex-col items-center justify-center">
        <div className="blog-container grid grid-cols-3 items-stretch gap-12 m-[3rem] w-[85%]">
          {blogs.map((post) => {

            return (
            <div className="blog-post rounded-lg shadow-lg h-full group">
              <Link
              key={post.slug}
              href={`/blogpost/${post.slug}`}
              >
                <Image
                  src ={post.featured_image}
                  width={400}
                  height={200}
                  alt={post.title}
                  className="w-full h-[200px] rounded-tl-lg rounded-tr-lg mb-4"
                 />
              </Link>
              <div className="p-6 gap-2 flex flex-col">
                <div className="flex justify-between">
                  <span className="font-semibold mr-[1rem] text-[0.8rem]">By {post.author}</span>
                  <span className="font-semibold text-[0.8rem]">Date: {post.date}</span>
                </div>
                <Link
                  key={post.slug}
                  href={`/blogpost/${post.slug}`}
                >
                <h2 className="text-xl font-semibold mb-2 group-hover:text-[#DA7422]">{post.title}</h2>
                </Link>
                <p className="text-gray-700 text-[15px]">{post.content[0].text.split(" ").slice(0, 14).join(" ")}</p>
              </div>
            </div>
            );
          })}
        </div>
      </div>
    );
}