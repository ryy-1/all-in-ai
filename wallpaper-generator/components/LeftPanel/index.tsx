import React, { useState } from 'react';

function LeftPanel({ onGenerate, loading }: { onGenerate: (data: any) => void, loading: boolean }) {
  const [prompt, setPrompt] = useState('');
  const [model, setModel] = useState('gemini-2.5-flash-image-preview');
  const [count, setCount] = useState('1');
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);
  const [imageUrl, setImageUrl] = useState<string | null>(null);

  // 处理图片上传
  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setUploadedFile(file);
      setUploading(true);

      try {
        // 创建 FormData 对象
        const formData = new FormData();
        formData.append('file', file);

        // 调用上传 API
        const response = await fetch('/api/upload', {
          method: 'POST',
          body: formData,
        });

        const result = await response.json();

        if (result.success) {
          setImageUrl(result.imageUrl);
          console.log('图片上传成功:', result.imageUrl);
        } else {
          console.error('上传失败:', result.error);
          alert('上传失败: ' + result.error);
        }
      } catch (error) {
        console.error('上传过程中出现错误:', error);
        alert('上传过程中出现错误');
      } finally {
        setUploading(false);
      }
    }
  };

  // 处理生成按钮点击
  const handleGenerate = () => {
    if (!prompt) {
      alert('请输入提示词');
      return;
    }

    onGenerate({
      prompt,
      model,
      count,
      imageUrl
    });
  };

  return (
    <div className="left-panel">
      <div className="model-section">
        <label>模型</label>
        <select 
          value={model} 
          onChange={(e) => setModel(e.target.value)}
        >
          <option value="gemini-2.5-flash-image-preview">gemini-2.5-flash-image-preview</option>
        </select>
      </div>
      
      <div className="prompt-section">
        <label>提示</label>
        <textarea 
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder="美丽的日落越过群山..."
        ></textarea>
      </div>
      
      <div className="reference-section">
        <label>参考图片</label>
        <div className="upload-area">
          <input 
            type="file" 
            accept="image/*" 
            style={{ display: 'none' }}
            onChange={handleFileUpload}
            id="image-upload"
            disabled={uploading}
          />
          <label htmlFor="image-upload" className="upload-content">
            {uploading ? (
              <div>上传中...</div>
            ) : imageUrl ? (
              <div>
                <p>已上传图片</p>
              </div>
            ) : (
              <>
                <img 
                  src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='24' height='24' viewBox='0 0 24 24' fill='none' stroke='%23999' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4'%3E%3C/path%3E%3Cpolyline points='7 10 12 15 17 10'%3E%3C/polyline%3E%3Cline x1='12' y1='15' x2='12' y2='3'%3E%3C/line%3E%3C/svg%3E" 
                  alt="上传图标"
                />
                <p>点击上传图片</p>
              </>
            )}
          </label>
        </div>
      </div>
      
      <div className="count-section">
        <label>图片数量</label>
        <select 
          value={count} 
          onChange={(e) => setCount(e.target.value)}
        >
          <option value="1">1张</option>
          <option value="2">2张</option>
          <option value="3">3张</option>
          <option value="4">4张</option>
        </select>
      </div>
      
      <button 
        id="generate-btn"
        onClick={handleGenerate}
        disabled={loading}
      >
        跑
      </button>
    </div>
  );
}

export default LeftPanel;