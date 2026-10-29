import Gridblog from "./components/Gridblog";
// Metadata for the page
export const metadata = {
  title: 'axiom Blogs',
  description: 'Blogs by axiom',
  keywords: ['axiom', 'Blogs', 'Next.js'],
  icons: {
    icon: '/favicon.ico'
  }
};

export default function Home() {
  return (
    <div>
      <div className="h-[50vh] relative bg-[url('/blog1.jpg')] bg-cover bg-center">
      <div className="absolute inset-0 bg-black/50 flex justify-center items-center">
        <h1 className="text-4xl text-white font-bold text-center">Blogs by axiom</h1>
      </div>
      </div>
      <Gridblog />
    </div>
  );
}
