import React from 'react';

const LoadingSkeleton = () => (
    <div className="skeleton-grid">
        {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="skeleton-card">
                <div className="skeleton-avatar"></div>
                <div className="skeleton-content">
                    <div className="skeleton-line skeleton-title"></div>
                    <div className="skeleton-line skeleton-text"></div>
                    <div className="skeleton-line skeleton-text short"></div>
                </div>
                <div className="skeleton-button"></div>
            </div>
        ))}
    </div>
);

export default LoadingSkeleton;