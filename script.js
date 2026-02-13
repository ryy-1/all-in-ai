document.addEventListener('DOMContentLoaded', function() {
  // 元素引用
  const uploadArea = document.getElementById('upload-area');
  const imageUpload = document.getElementById('image-upload');
  const generateBtn = document.getElementById('generate-btn');
  const outputContainer = document.getElementById('output-container');
  const historyContainer = document.getElementById('history-container');
  const loginBtn = document.querySelector('.login-btn');
  const vipBtn = document.querySelector('.vip-btn');
  
  // 上传区域点击事件
  uploadArea.addEventListener('click', function() {
    imageUpload.click();
  });
  
  // 文件选择事件
  imageUpload.addEventListener('change', function(e) {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const reader = new FileReader();
      
      reader.onload = function(e) {
        // 这里可以显示上传的图片预览
        console.log('图片已上传:', e.target.result);
      };
      
      reader.readAsDataURL(file);
    }
  });
  
  // 生成按钮点击事件
  generateBtn.addEventListener('click', function() {
    const prompt = document.getElementById('prompt-input').value;
    const model = document.getElementById('model-select').value;
    const count = document.getElementById('count-select').value;
    
    if (!prompt) {
      alert('请输入提示词');
      return;
    }
    
    // 显示加载状态
    showLoading();
    
    // 模拟生成过程
    setTimeout(function() {
      hideLoading();
      generateWallpaper(prompt, model, count);
    }, 2000);
  });
  
  // 登录按钮点击事件
  loginBtn.addEventListener('click', function() {
    alert('登录功能开发中');
  });
  
  // 充值按钮点击事件
  vipBtn.addEventListener('click', function() {
    alert('充值功能开发中');
  });
  
  // 显示加载状态
  function showLoading() {
    const loadingDiv = document.createElement('div');
    loadingDiv.className = 'loading';
    loadingDiv.id = 'loading';
    
    const spinner = document.createElement('div');
    spinner.className = 'loading-spinner';
    
    loadingDiv.appendChild(spinner);
    outputContainer.appendChild(loadingDiv);
  }
  
  // 隐藏加载状态
  function hideLoading() {
    const loadingDiv = document.getElementById('loading');
    if (loadingDiv) {
      loadingDiv.remove();
    }
  }
  
  // 生成壁纸
  function generateWallpaper(prompt, model, count) {
    // 生成随机图片 URL（使用占位符图片服务）
    const imageUrl = `https://picsum.photos/800/600?random=${Math.floor(Math.random() * 1000)}`;
    
    // 更新输出区域
    outputContainer.innerHTML = `
      <img src="${imageUrl}" alt="生成的壁纸" class="output-image">
    `;
    
    // 添加到历史记录
    addToHistory(imageUrl);
  }
  
  // 添加到历史记录
  function addToHistory(imageUrl) {
    const now = new Date();
    const timeString = now.toLocaleTimeString();
    
    const historyItem = document.createElement('div');
    historyItem.className = 'history-item';
    historyItem.setAttribute('data-time', timeString);
    
    historyItem.innerHTML = `
      <img src="${imageUrl}" alt="历史壁纸" class="history-image">
    `;
    
    // 点击历史记录项，显示到输出区域
    historyItem.addEventListener('click', function() {
      const imgSrc = this.querySelector('.history-image').src;
      outputContainer.innerHTML = `
        <img src="${imgSrc}" alt="历史壁纸" class="output-image">
      `;
    });
    
    // 添加到历史记录容器的开头
    historyContainer.insertBefore(historyItem, historyContainer.firstChild);
    
    // 限制历史记录数量为 4 个
    if (historyContainer.children.length > 4) {
      historyContainer.removeChild(historyContainer.lastChild);
    }
  }
  
  // 初始化历史记录
  function initHistory() {
    // 模拟一些历史记录
    for (let i = 0; i < 4; i++) {
      const imageUrl = `https://picsum.photos/800/600?random=${i}`;
      addToHistory(imageUrl);
    }
  }
  
  // 初始化
  initHistory();
});