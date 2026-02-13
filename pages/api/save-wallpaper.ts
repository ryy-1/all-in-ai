// pages/api/save-wallpaper.ts
import { NextApiRequest, NextApiResponse } from 'next'
import { createClient } from '../../utils/supabase/server'

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  // 仅允许 POST 方法
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method Not Allowed' })
  }

  // 从请求体获取参数
  const { prompt, image_url } = req.body
  const supabase = createClient()

  // 1. 获取当前登录用户
  const { data: { user }, error: authError } = await supabase.auth.getUser()

  // 2. 未登录处理
  if (authError || !user) {
    return res.status(401).json({ success: false, message: '请先登录' })
  }

  // 3. 插入数据到 wallpapers 表
  const { data, error } = await supabase
    .from('wallpapers')
    .insert([
      {
        user_id: user.id,
        prompt,
        image_url,
      },
    ])
    .select()

  if (error) {
    return res.status(500).json({ success: false, message: error.message })
  }

  return res.status(200).json({ success: true, data })
}