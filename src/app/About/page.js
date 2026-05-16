

export default function About() {
  return (
    <div>
      <div className="flex flex-col py-15 justify-center items-center">
      <h1 className="text-4xl font-bold mb-4">About Us</h1>
      <p className="text-lg text-center max-w-2xl">
        Welcome to our About page! We are dedicated to providing the best content and resources for our users. Our team works tirelessly to ensure that we deliver high-quality information and services. Thank you for being a part of our community!
      </p>
      </div>
    </div>
  );
}
// Metadata for the page
export const metadata = { 
    title: 'About Us - Cortexure Blogs',
    description: 'Learn more about Masab Blogs and our mission.',
    keywords: ['About Us', 'Masab', 'Blogs', 'Next.js'],
    icons: {
      icon: '/favicon.ico'
    }
}