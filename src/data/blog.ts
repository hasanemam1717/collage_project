export interface BlogPost {
  id: number;
  title: string;
  excerpt: string;
  content: string;
  author: string;
  date: string;
  category: string;
  image: string;
  slug: string;
}

export const blogPosts: BlogPost[] = [
  {
    id: 1,
    title: "The Future of Digital Marketing in 2026",
    excerpt:
      "Explore the emerging trends shaping the marketing landscape and how your business can stay ahead of the curve.",
    content:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
    author: "Dr. Sarah Mitchell",
    date: "2026-06-01",
    category: "Digital Marketing",
    image: "/blog/blog-1.jpg",
    slug: "future-of-digital-marketing-2026",
  },
  {
    id: 2,
    title: "Building a Strong Brand Identity",
    excerpt:
      "Learn the key elements of creating a memorable brand that connects with your target audience.",
    content:
      "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident.",
    author: "Dr. Emily Rodriguez",
    date: "2026-05-15",
    category: "Brand Strategy",
    image: "/blog/blog-2.jpg",
    slug: "building-strong-brand-identity",
  },
  {
    id: 3,
    title: "Data-Driven Marketing Strategies",
    excerpt:
      "How leveraging analytics and customer data can transform your marketing campaigns and boost ROI.",
    content:
      "Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis.",
    author: "Prof. James Chen",
    date: "2026-04-28",
    category: "Analytics",
    image: "/blog/blog-3.jpg",
    slug: "data-driven-marketing-strategies",
  },
  {
    id: 4,
    title: "Content Marketing in the Age of AI",
    excerpt:
      "Discover how artificial intelligence is revolutionizing content creation and distribution.",
    content:
      "Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt.",
    author: "Prof. Michael Thompson",
    date: "2026-04-10",
    category: "Content Marketing",
    image: "/blog/blog-4.jpg",
    slug: "content-marketing-age-of-ai",
  },
  {
    id: 5,
    title: "Social Media Trends to Watch",
    excerpt:
      "Stay updated with the latest social media platforms and strategies for maximum engagement.",
    content:
      "At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis praesentium voluptatum deleniti atque corrupti quos dolores et quas molestias excepturi.",
    author: "Dr. Sarah Mitchell",
    date: "2026-03-22",
    category: "Social Media",
    image: "/blog/blog-5.jpg",
    slug: "social-media-trends-2026",
  },
  {
    id: 6,
    title: "Measuring Marketing ROI Effectively",
    excerpt:
      "A comprehensive guide to tracking and measuring the return on investment of your marketing efforts.",
    content:
      "Et harum quidem rerum facilis est et expedita distinctio. Nam libero tempore, cum soluta nobis est eligendi optio cumque nihil impedit quo minus id quod maxime placeat facere.",
    author: "Prof. James Chen",
    date: "2026-03-08",
    category: "Analytics",
    image: "/blog/blog-6.jpg",
    slug: "measuring-marketing-roi",
  },
];
