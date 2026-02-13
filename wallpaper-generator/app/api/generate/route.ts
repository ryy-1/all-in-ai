import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { prompt, model, count, imageUrl } = body;

    if (!prompt) {
      return NextResponse.json({ success: false, error: 'Prompt is required' }, { status: 400 });
    }

    const apiKey = process.env.API_KEY;
    if (!apiKey) {
      return NextResponse.json({ success: false, error: 'API key is not configured' }, { status: 500 });
    }

    const url = 'https://api.apimart.ai/v1/images/generations';
    
    // 构建请求体
    const payload = {
      model: model || 'gemini-2.5-flash-image-preview',
      prompt: prompt,
      size: '1:1',
      n: parseInt(count) || 1,
      image_urls: [] // 这里可以添加上传的参考图片 URL
    };

    // 如果有上传的图片 URL，添加到请求体中
    if (imageUrl) {
      payload.image_urls.push(imageUrl);
    }

    const headers = {
      'Authorization': `Bearer ${apiKey}`,
      'Content-Type': 'application/json'
    };

    // 调用中转 API
    const response = await fetch(url, {
      method: 'POST',
      headers: headers,
      body: JSON.stringify(payload)
    });

    const data = await response.json();

    if (response.ok) {
      // 假设 API 返回的是一个包含 images 数组的对象
      // 实际返回格式可能需要根据 API 文档调整
      return NextResponse.json({
        success: true,
        images: data.images || []
      });
    } else {
      return NextResponse.json({
        success: false,
        error: data.error?.message || 'Failed to generate image'
      }, { status: 500 });
    }
  } catch (error) {
    console.error('Error in generate API:', error);
    return NextResponse.json({
      success: false,
      error: 'Internal server error'
    }, { status: 500 });
  }
}