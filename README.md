# Next_Lesson05: Navigation and Routing in Next.js

## Overview
This project demonstrates key navigation and routing concepts in Next.js 13+ using the App Router. Learn how to create multiple pages, implement dynamic routing, and handle client-side navigation in a Next.js application.

## Project Setup
```bash
# Create project directory
D:\NextProjects\next_basics>mkdir next_lesson05
D:\NextProjects\next_basics>cd next_lesson05

# Initialize Next.js project
npx create-next-app@latest ./
```

### Configuration Selected

- ✅ No TypeScript
- ✅ No ESLint
- ✅ No `src/` directory
- ✅ Use Tailwind CSS
- ✅ Use App Router (recommended)
- ✅ Use Turbopack
- ✅ Import alias (@/*)

### Dependencies

```json
{
  "dependencies": {
    "react": "^18",
    "react-dom": "^18",
    "next": "14.1.0"
  },
  "devDependencies": {
    "postcss": "^8",
    "tailwindcss": "^3"
  }
}
```

## Project Structure

```bash
next_lesson05/
├── app/
│   ├── page.js                # Home page
│   ├── layout.js              # Root layout with navigation
│   ├── about/
│   │   └── page.js           # About page
│   └── blog/
│       ├── page.js           # Blog listing page
│       └── [slug]/           # Dynamic route
│           └── page.js       # Dynamic blog post page
├── public/
└── package.json
```

## Implementation Steps

### 1. Adding a Second Page

Create a new page in page.js:

```jsx
export default function AboutPage() {
  return (
    <div className="h-screen flex items-center justify-center">
      <h1 className="text-3xl font-bold">About Page</h1>
    </div>
  );
}
```

### 2. Linking Pages

Update layout.js with navigation:

```jsx
import Link from "next/link";

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <nav className="p-4 bg-gray-900 text-white">
          <ul className="flex space-x-4">
            <li><Link href="/">Home</Link></li>
            <li><Link href="/about">About</Link></li>
          </ul>
        </nav>
        {children}
      </body>
    </html>
  );
}
```

### 3. Dynamic Content with Router

Create dynamic blog posts in page.js:

```jsx
async function getBlogPost(slug) {
  return {
    title: `Blog Post: ${slug}`,
    content: `This is the content for ${slug}`,
    slug: slug,
  };
}

export default async function BlogPost({ params }) {
  const slug = await params.slug;
  const post = await getBlogPost(slug);

  return (
    <div className="h-screen flex items-center justify-center">
      <h1 className="text-2xl font-bold">{post.title}</h1>
      <p>{post.content}</p>
    </div>
  );
}
```

#### 3.1 Dynamic Routing in Next.js 13+

Dynamic routing allows you to create pages that can handle dynamic data based on URL parameters. Let me explain with examples.

##### Basic Structure

```bash
app/
└── blog/
    ├── page.js           # /blog
    └── [slug]/          # Dynamic segment
        └── page.js      # /blog/any-post-title
```

##### Blog Listing Page

```javascript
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

```

##### Dynamic Blog Post Page

```javascript
async function getBlogPost(slug) {
  // Simulate API call
  await new Promise(resolve => setTimeout(resolve, 1000));
  
  return {
    title: `Post about ${slug}`,
    content: `This is the content for ${slug}`,
  };
}

export default async function BlogPost({ params }) {
  // Always await params in dynamic routes
  const slug = await params.slug;
  const post = await getBlogPost(slug);

  return (
    <article className="container mx-auto p-4">
      <h1 className="text-4xl font-bold mb-4">{post.title}</h1>
      <p className="text-gray-600">{post.content}</p>
    </article>
  );
}
```

##### Multiple Dynamic Segments

You can also have multiple dynamic segments:

```bash
app/
└── blog/
    └── [category]/           # First dynamic segment
        └── [slug]/          # Second dynamic segment
            └── page.js      # /blog/tech/my-post
```

```javascript
export default async function CategoryBlogPost({ params }) {
  const category = await params.category;
  const slug = await params.slug;

  return (
    <div className="container mx-auto p-4">
      <p>Category: {category}</p>
      <p>Post: {slug}</p>
    </div>
  );
}
```

## Key Points

- Dynamic segments are denoted by square brackets `[param]`
- Always `await` params in dynamic routes
- Add loading.js for loading states
- Add error.js for error handling
- Use generateMetadata for SEO

```javascript
export default function Loading() {
  return (
    <div className="h-screen flex items-center justify-center">
      <div className="animate-spin rounded-full h-32 w-32 border-t-2 border-b-2 border-blue-500"></div>
    </div>
  );
}

```

```javascript
"use client";

export default function Error({ error, reset }) {
  return (
    <div className="h-screen flex flex-col items-center justify-center">
      <h2 className="text-2xl font-bold mb-4">Something went wrong!</h2>
      <button
        onClick={() => reset()}
        className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
      >
        Try again
      </button>
    </div>
  );
}

```

To test dynamic routing:

1. Start your development server:

```bash
npm run dev
```

2. Visit these URLs:
   - <http://localhost:3000/blog>
   - <http://localhost:3000/blog/first-post>
   - <http://localhost:3000/blog/second-post>
   - <http://localhost:3000/blog/third-post>


### 4. Prefetching

Implement prefetching control in navigation:

```jsx
<Link href="/about" prefetch={false}>About</Link>
```

### 5. Active Link Detection

Add active link highlighting:

```jsx
"use client";
import { usePathname } from "next/navigation";

export default function Navigation() {
  const pathname = usePathname();
  
  return (
    <nav className="p-4 bg-gray-900 text-white">
      <Link 
        href="/" 
        className={pathname === "/" ? "text-yellow-500" : ""}
      >
        Home
      </Link>
    </nav>
  );
}
```

### 6. Using Next/Router

Implement programmatic navigation:

```jsx
"use client";
import { useRouter } from "next/navigation";

export default function HomePage() {
  const router = useRouter();
  
  return (
    <button onClick={() => router.push("/about")}>
      Go to About
    </button>
  );
}
```

## Running the Project

```bash
# Install dependencies
npm install

# Run development server
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000) to see your application.

## Key Learning Points

- Page creation and navigation
- Using the `Link` component
- Dynamic routing with `[slug]`
- Prefetching optimization
- Active link detection
- Client-side navigation

## Next Steps

- Implement data fetching
- Add authentication
- Create API routes
- Add state management
- Implement middleware

## Author

**[Chieng Sisovin](https://github.com/sisovin)**

## GitHub Integration Steps

1. **Initialize Git Repository:**

   ```sh
   git init
   ```

2. **Add Remote Repository:**

   ```sh
   git remote add origin https://github.com/sisovin/next_lesson05.git
   ```

3. **Commit and Push Changes:**

   ```sh
   git add .
   git commit -m "Initial commit the next_lesson05"
   git push -u origin main
   ```

## License

This project is open source and available under the MIT license.

## Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [App Router Documentation](https://nextjs.org/docs/app)
- [Routing Documentation](https://nextjs.org/docs/app/building-your-application/routing)