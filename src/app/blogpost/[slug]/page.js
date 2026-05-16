'use client';
import { useParams } from 'next/navigation';

const slug = () => {
    const params = useParams();
  return (
    <div className=''>
      <div className=''>
        <div className="flex flex-col items-center justify-center h-[45vh] p-[5rem] mb-[2rem] bg-[url('/blogheader.jpg')] bg-cover bg-center ">
          <h1 className='text-3xl font-bold text-white'>{params.slug}</h1>
        </div>
        <div className='px-[5rem] py-[2rem]'>
          <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Eaque, sed fuga quam, ipsam quod ex atque deserunt optio rerum voluptates et? Fuga non hic, ratione exercitationem vitae voluptatem reprehenderit quas.</p>
        </div>
      </div>
    </div>
  )
}

export default slug