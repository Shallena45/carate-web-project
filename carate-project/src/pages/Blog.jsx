import { Link } from 'react-router-dom';
import './Blog.css';

const blogPosts = [
  {
    id: 1,
    title: 'The Ultimate Guide to Choosing an Engagement Ring',
    excerpt: 'Discover everything you need to know about selecting the perfect engagement ring for your special someone.',
    image: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=500',
    date: 'December 1, 2024',
    category: 'Guides',
  },
  {
    id: 2,
    title: 'How to Care for Your Diamond Jewelry',
    excerpt: 'Learn the best practices for maintaining the sparkle and brilliance of your diamond pieces.',
    image: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=500',
    date: 'November 28, 2024',
    category: 'Care Tips',
  },
  {
    id: 3,
    title: '2024 Jewelry Trends You Need to Know',
    excerpt: 'Stay ahead of the curve with the latest jewelry trends that are taking the fashion world by storm.',
    image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=500',
    date: 'November 25, 2024',
    category: 'Trends',
  },
  {
    id: 4,
    title: 'The History of Gold in Jewelry Making',
    excerpt: 'Explore the fascinating history of gold and its enduring role in jewelry craftsmanship.',
    image: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=500',
    date: 'November 20, 2024',
    category: 'History',
  },
];

const Blog = () => {
  return (
    <div className="blog-page">
      <div className="blog-header">
        <h1>Our Blog</h1>
        <p>Insights, trends, and tips from the world of jewelry</p>
      </div>

      <div className="container">
        <div className="blog-grid">
          {blogPosts.map(post => (
            <article key={post.id} className="blog-card">
              <div className="blog-image">
                <img src={post.image} alt={post.title} />
                <span className="blog-category">{post.category}</span>
              </div>
              <div className="blog-content">
                <span className="blog-date">{post.date}</span>
                <h2>{post.title}</h2>
                <p>{post.excerpt}</p>
                <Link to={`/blog/${post.id}`} className="read-more">
                  Read More →
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Blog;
