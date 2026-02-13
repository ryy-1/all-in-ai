'use server';

import { createClient } from '@/utils/supabase/server';

export async function saveWallpaper(prompt: string, imageUrl: string) {
  const supabase = createClient();

  try {
    // 获取当前登录用户的信息
    const { data: { user }, error: authError } = await supabase.auth.getUser();

    if (authError || !user) {
      return {
        success: false,
        message: '请先登录'
      };
    }

    // 将数据插入到 wallpapers 表中
    const { error: insertError } = await supabase
      .from('wallpapers')
      .insert({
        user_id: user.id,
        prompt,
        image_url: imageUrl
      })
      .select();

    if (insertError) {
      return {
        success: false,
        message: `保存失败: ${insertError.message}`
      };
    }

    return {
      success: true,
      message: '保存成功'
    };
  } catch (error: any) {
    return {
      success: false,
      message: `发生错误: ${error.message}`
    };
  }
}
