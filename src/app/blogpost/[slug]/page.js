'use client';
import { useParams } from 'next/navigation';
import { useEffect, useState } from 'react';

export default function Page() {
  // Destructuring
  const { slug } = useParams();
  const [blogItem, setBlogItem] = useState(null);

  useEffect(() => {
    if (!slug) return;
    // slug parameter
    fetch(`/api/getblog?slug=${encodeURIComponent(slug)}`)
      .then((res) => res.json())
      .then((parsed) => {
        setBlogItem(parsed);
      })
      .catch((err) => {
        console.error('Failed to load blog:', err);
      });
  }, [slug]);

  return (
    <div className=''>
      <div className=''>
        <div className="flex flex-col items-center justify-center h-[45vh] p-[5rem] mb-[2rem] bg-[url('/blogheader.jpg')] bg-cover bg-center ">
          <h1 className='text-3xl font-bold text-white'>{blogItem?.title ?? ''}</h1>
        </div>
        <div className='px-[7rem] py-[2rem]'>
          {blogItem?.content?.length ? (
            blogItem.content.map((contentPart, index) => {
              if (contentPart.type === 'heading') {
                const Tag = `h${contentPart.level}`;
                return (
                  <Tag key={index} className="text-xl font-semibold">
                    {contentPart.text}
                  </Tag>
                );
              } else if (contentPart.type === 'paragraph') {
                return (
                  <p key={index} className="mb-4">
                    {contentPart.text}
                  </p>
                );
              }
              return null;
            })
          ) : (
            <p>Loading content...</p>
          )}
        </div>
      </div>
    </div>
  )
}
