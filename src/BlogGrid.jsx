import React from 'react';
import './BlogGrid.css';

const BlogGrid = () => {
  const blogPosts = [
    {
      id: 1,
      title: "50+ High rated online banking mobile apps on playstore",
      excerpt: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc elit ipsum, vestibulum non odio vel, posuere posuere tortor.",
      image: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=500&h=300&fit=crop",
      category: "Banking",
      date: "March 15, 2024",
      author: "John Doe",
      readTime: "5 min read"
    },
    {
      id: 2,
      title: "Want to use Growup in your organization?",
      excerpt: "Sed tempor mi at nunc commodo, quis tincidunt turpis finibus. Pellentesque congue neque justo, vel accumsan dolor.",
      image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=500&h=300&fit=crop",
      category: "Business",
      date: "March 14, 2024",
      author: "Jane Smith",
      readTime: "3 min read"
    },
    {
      id: 3,
      title: "The Future of Mobile Banking Technology",
      excerpt: "Maecenas tincidunt risus et interdum lobortis. Nunc nec eros mattis diam suscipit tristique at sit amet elit.",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=500&h=300&fit=crop",
      category: "Technology",
      date: "March 13, 2024",
      author: "Mike Johnson",
      readTime: "7 min read"
    },
    {
      id: 4,
      title: "Best Security Practices for Digital Payments",
      excerpt: "Etiam in lobortis dui. Praesent aliquam erat at lectus ullamcorper, nec vulputate justo facilisis.",
      image: "https://images.unsplash.com/photo-1563986768494-4dee2753ff3f?w=500&h=300&fit=crop",
      category: "Security",
      date: "March 12, 2024",
      author: "Sarah Wilson",
      readTime: "6 min read"
    },
    {
      id: 5,
      title: "How AI is Transforming Financial Services",
      excerpt: "Vivamus suscipit tortor eget felis porttitor volutpat. Sed porttitor lectus nibh, eget aliquet turpis.",
      image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=500&h=300&fit=crop",
      category: "AI & Finance",
      date: "March 11, 2024",
      author: "David Brown",
      readTime: "8 min read"
    },
    {
      id: 6,
      title: "Mobile App Development Trends 2024",
      excerpt: "Nulla porttitor accumsan tincidunt. Curabitur aliquet quam id dui posuere blandit. Vivamus magna justo.",
      image: "https://images.unsplash.com/photo-1551650975-87deedd944c3?w=500&h=300&fit=crop",
      category: "Development",
      date: "March 10, 2024",
      author: "Emily Davis",
      readTime: "4 min read"
    }
  ];

  return (
    <div className="blog-grid-container">
      <div className="blog-header">
        <h1>Blog Grid</h1>
        <p>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. 
          Nunc elit ipsum, vestibulum non odio vel, posuere posuere tortor.
        </p>
      </div>
      
      <div className="blog-grid">
        {blogPosts.map(post => (
          <article key={post.id} className="blog-card">
            <div className="blog-image">
              <img src={post.image} alt={post.title} />
              <div className="blog-category">{post.category}</div>
            </div>
            
            <div className="blog-content">
              <div className="blog-meta">
                <span className="blog-date">{post.date}</span>
                <span className="blog-author">By {post.author}</span>
                <span className="blog-read-time">{post.readTime}</span>
              </div>
              
              <h2 className="blog-title">{post.title}</h2>
              <p className="blog-excerpt">{post.excerpt}</p>
              
              <button className="blog-read-more">
                Read More →
              </button>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
};

export default BlogGrid;
