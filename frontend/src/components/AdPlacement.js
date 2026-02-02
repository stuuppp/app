import React from 'react';

const AdPlacement = ({ position = 'top', className = '' }) => {
  return (
    <div className={`ad-placement ad-placement-${position} ${className}`}>
      <span className="ad-label">Publicité</span>
      <div className="ad-content">
        {/* Google AdSense code will go here */}
        <p className="ad-placeholder">Espace publicitaire Google AdSense</p>
        <p className="ad-dimensions">
          {position === 'top' && '728x90 (Leaderboard)'}
          {position === 'sidebar' && '300x250 (Medium Rectangle)'}
          {position === 'bottom' && '728x90 (Leaderboard)'}
          {position === 'inline' && '336x280 (Large Rectangle)'}
        </p>
      </div>
    </div>
  );
};

export default AdPlacement;
