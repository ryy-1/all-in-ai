import React from 'react';

function RightPanel({ outputImage, history, loading, onHistoryClick }) {
  return (
    <div className="right-panel">
      <div className="output-section">
        <h3>输出</h3>
        <div className="output-container">
          {loading ? (
            <div className="loading">
              <div className="loading-spinner"></div>
            </div>
          ) : outputImage ? (
            <img 
              src={outputImage} 
              alt="生成的壁纸" 
              className="output-image"
            />
          ) : (
            <div className="no-image">还没生成图片</div>
          )}
        </div>
      </div>
      
      <div className="history-section">
        <h3>历史生成</h3>
        <div className="history-container">
          {history.map((item) => (
            <div 
              key={item.id}
              className="history-item"
              data-time="生成时间"
              onClick={() => onHistoryClick(item.imageUrl)}
            >
              <img 
                src={item.imageUrl} 
                alt="历史壁纸" 
                className="history-image"
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default RightPanel;