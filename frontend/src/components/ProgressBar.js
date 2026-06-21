import React from 'react';
import './ProgressBar.css';

function ProgressBar({ current, target, label, color }) {
  const percentage = Math.min((current / target) * 100, 100);
  const overPercentage = Math.max((current / target) * 100 - 100, 0);

  return (
    <div className="progress-container">
      <div className="progress-bar">
        <div
          className="progress-fill"
          style={{
            width: `${Math.min(percentage, 100)}%`,
            backgroundColor: color,
          }}
        ></div>
        {overPercentage > 0 && (
          <div
            className="progress-overflow"
            style={{
              width: `${Math.min(overPercentage, 100)}%`,
              backgroundColor: '#F44336',
            }}
          ></div>
        )}
      </div>
    </div>
  );
}

export default ProgressBar;
