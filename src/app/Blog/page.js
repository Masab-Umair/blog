import Gridblog from "../components/Gridblog";


export default function Blog() {
  return (
    <div>
      <div className="flex flex-col items-center justify-center py-15">
      <h1 className="text-4xl font-bold mb-4">Blog</h1>
      <p className="text-lg text-center max-w-2xl">
        Welcome to our Blog page! We are dedicated to providing the best content and resources for our users. Our team works tirelessly to ensure that we deliver high-quality information and services. Thank you for being a part of our community!
      </p>
      </div>
      <Gridblog/>

    </div>
  );
}
// Metadata for the page
export const metadata = { 
    title: 'Blog - Cortexure Blogs',
    description: 'Learn more about Masab Blogs and our mission.',
    keywords: ['Blog', 'Masab', 'Blogs', 'Next.js'],
    icons: {
      icon: '/favicon.ico'
    }
}