import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  try {
    // 由于是演示，暂时返回一个默认的图片 URL
    // 实际项目中，这里应该处理文件上传并返回上传后的 URL
    const imageUrl = 'https://cdn.apimart.ai/files/9998237590083776-36dfe26e-f6dd-43d4-83d5-afc5e6d29070-image_task_01K9BX28VRC2WG4S6F0N0DYWPJ_0.png';
    
    return NextResponse.json({
      success: true,
      imageUrl: imageUrl
    });
  } catch (error) {
    console.error('Error in upload API:', error);
    return NextResponse.json({
      success: false,
      error: 'Internal server error'
    }, { status: 500 });
  }
}