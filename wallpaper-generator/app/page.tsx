import React, { useState, useEffect } from 'react';
import LeftPanel from '../components/LeftPanel';
import RightPanel from '../components/RightPanel';
import TopRight from '../components/TopRight';

interface HistoryItem {
  id: number;
  imageUrl: string;
  time: string;
}

export default function Home() {
  const [outputImage, setOutputImage] = useState<string | null>(null);
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [loading, setLoading] = useState(false);

  // 初始化历史记录
  useEffect(() => {
    const initialHistory: HistoryItem[] = [];
    for (let i = 0; i < 4; i++) {
      initialHistory.push({
        id: i,
        imageUrl: `https://picsum.photos/800/600?random=${i}`,
        time: new Date().toLocaleTimeString()
      });
    }
    setHistory(initialHistory);
  }, []);

  // 处理生成按钮点击
  const handleGenerate = async (data: any) => {
    setLoading(true);

    try {
      // 调用后端 API
      const response = await fetch('/api/generate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });

      const result = await response.json();

      if (result.success) {
        // 假设 API 返回的是一个图片 URL 数组
        const newImageUrl = result.images[0];
        setOutputImage(newImageUrl);

        // 添加到历史记录
        const newHistoryItem: HistoryItem = {
          id: Date.now(),
          imageUrl: newImageUrl,
          time: new Date().toLocaleTimeString()
        };

        setHistory(prev => {
          const updated = [newHistoryItem, ...prev];
          return updated.slice(0, 4); // 保持最多4条历史记录
        });
      } else {
        alert('生成失败: ' + result.error);
      }
    } catch (error) {
      console.error('Error generating image:', error);
      alert('生成过程中出现错误');
    } finally {
      setLoading(false);
    }
  };

  // 处理历史记录点击
  const handleHistoryClick = (imageUrl: string) => {
    setOutputImage(imageUrl);
  };

  return (
    <div className="wallpaper-generator">
      <LeftPanel 
        onGenerate={handleGenerate} 
        loading={loading} 
      />
      <RightPanel 
        outputImage={outputImage} 
        history={history} 
        loading={loading} 
        onHistoryClick={handleHistoryClick} 
      />
      <TopRight />
    </div>
  );
}