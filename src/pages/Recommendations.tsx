import React from 'react';
import './Recommendations.css';

const Recommendations: React.FC = () => {
  return (
    <div className="timeline-container">
      <div className="recommendation-card" style={{ textAlign: 'center', padding: '60px 20px' }}>
        <div style={{ fontSize: '64px', marginBottom: '20px' }}>&#x23F3;</div>
        <h2 style={{ color: '#e50914', marginBottom: '12px' }}>Uploading Soon</h2>
        <p style={{ color: '#ccc', fontSize: '16px' }}>
          Recommendations from colleagues and managers are on their way. Check back soon!
        </p>
      </div>
    </div>
  );
};

export default Recommendations;
