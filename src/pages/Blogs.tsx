import React from 'react';
import './Blogs.css';
import { FaMedium, FaNewspaper } from 'react-icons/fa';

const blogs = [
  {
    title: "UConn Grad Student Wins Predictive Modeling Championship",
    platform: "UConn Today (Featured)",
    icon: <FaNewspaper />,
    link: "https://today.uconn.edu/2026/01/an-all-nighter-perseverance-helped-uconn-grad-student-win-predictive-modeling-championship/",
    description: "Featured by the University of Connecticut — how an all-nighter and perseverance led to winning the Predictive Modeling Championship.",
    featured: true,
  },
  {
    title: "Correlation is Like an Ex — Hard to Live With, Risky to Remove",
    platform: "Medium",
    icon: <FaMedium />,
    link: "https://medium.com/@udaypandey711/correlation-is-like-an-ex-hard-to-live-with-risky-to-remove-9bdb1558b576",
    description: "A fun and insightful take on correlation in data science — why it matters, why it is misunderstood, and what happens when you ignore it.",
    featured: false,
  },
];

const Blogs: React.FC = () => {
  return (
    <div className="blogs-container">
      <h2 className="blogs-title">✍️ My Blog Posts &amp; Features</h2>
      <p className="blogs-intro">Sharing ideas at the intersection of data, AI, and real-world problem solving. More blogs coming soon!</p>
      <div className="blogs-grid">
        {blogs.map((blog, index) => (
          <a href={blog.link} key={index} target="_blank" rel="noopener noreferrer" className="blog-card" style={{ '--delay': `${index * 0.2}s`, border: blog.featured ? '2px solid #e50914' : undefined } as React.CSSProperties}>
            {blog.featured && <span style={{ background: '#e50914', color: '#fff', fontSize: '11px', fontWeight: 700, padding: '3px 10px', borderRadius: '4px', marginBottom: '10px', display: 'inline-block', letterSpacing: '1px' }}>&#11088; FEATURED</span>}
            <div className="blog-icon animated-icon">{blog.icon}</div>
            <div className="blog-info animated-text">
              <h3 className="blog-title">{blog.title}</h3>
              <p className="blog-description">{blog.description}</p>
              <span className="blog-platform">{blog.platform}</span>
            </div>
          </a>
        ))}
      </div>
      <p style={{ textAlign: 'center', color: '#888', marginTop: '40px', fontSize: '14px' }}>
        🚀 More blogs uploading soon — stay tuned!
      </p>
    </div>
  );
};

export default Blogs;
