import React from 'react';

function TopRight() {
  return (
    <div className="top-right">
      <div className="user-actions">
        {/* 预留登录按钮位置 */}
        <button className="login-btn">登录</button>
        {/* 预留充值按钮位置 */}
        <button className="vip-btn">充值</button>
      </div>
    </div>
  );
}

export default TopRight;