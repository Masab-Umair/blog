import Link from "next/link";

const blog = [
  {
    image: "/blog1.jpg",
    title: "First Blog Post",
    link: "/blogpost/Blog1/",
    excerpt: "lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua."
  },
  {
    image: "/blog2.jpg",
    title: "Second Blog Post",
    link: "/blogpost/Blog2/",
    excerpt: "lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua."
  },
  {
    image: "/blog3.jpg",
    title: "Third Blog Post",
    link: "/blogpost/Blog3/",
    excerpt: "lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua."
  },
  {
    image: "/blog3.jpg",
    title: "Fourth Blog Post",
    link: "/blogpost/Blog4/",
    excerpt: "lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua."
  },
  {
    image: "/blog3.jpg",
    title: "Fifth Blog Post",
    link: "/blogpost/Blog5/",
    excerpt: "lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua."
  },
  {
    image: "/blog3.jpg",
    title: "Sixth Blog Post",
    link: "/blogpost/Blog6/",
    excerpt: "lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua."
  }
];

export default function Gridblog() {
  return (
    <div className="flex flex-col items-center justify-center">      
      <div className="blog-container grid grid-cols-3 items-center gap-12 m-[3rem] w-[85%]">
        {blog.map((post, index) => (
          <div key={index} className="blog-post rounded-lg shadow-lg">
            <img src={post.image} alt={post.title} className="w-full h-[200px] rounded-tl-lg rounded-tr-lg mb-4" />
            <div className="p-6">
              <Link href={post.link}>
                <h2 className="text-xl font-semibold mb-2">{post.title}</h2>
              </Link>
            <p className="text-gray-700 text-[15px]">{post.excerpt}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
