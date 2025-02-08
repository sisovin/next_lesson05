export default function BlogPage() {
  const blogPosts = [
    { id: 1, slug: "first-post", title: "First Blog Post" },
    { id: 2, slug: "second-post", title: "Second Blog Post" },
    { id: 3, slug: "third-post", title: "Third Blog Post" },
  ];

  return (
    <div className="h-screen flex flex-col items-center justify-center">
      <h1 className="text-3xl font-bold mb-6">Blog Posts</h1>
      <ul className="space-y-4">
        {blogPosts.map((post) => (
          <li key={post.id}>
            <a
              href={`/blog/${post.slug}`}
              className="text-blue-500 hover:underline"
            >
              {post.title}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
