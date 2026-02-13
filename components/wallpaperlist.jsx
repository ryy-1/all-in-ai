'use client' // 明确标记为客户端组件

import { useEffect, useState } from 'react'
// 从我们之前创建的客户端客户端导入
import { createClient } from '@/utils/supabase/client'

export default function WallpaperList() {
  const [wallpapers, setWallpapers] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  // 使用客户端客户端
  const supabase = createClient()

  useEffect(() => {
    async function fetchUserWallpapers() {
      try {
        // 获取当前登录用户
        const { data: { user }, error: userError } = await supabase.auth.getUser()

        if (userError || !user) {
          setError('请先登录')
          setLoading(false)
          return
        }

        // 从数据库读取当前用户的壁纸
        const { data, error: fetchError } = await supabase
          .from('wallpapers')
          .select('*')
          .eq('user_id', user.id)
          .order('created_at', { ascending: false })

        if (fetchError) {
          throw fetchError
        }

        setWallpapers(data)
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    fetchUserWallpapers()
  }, [supabase])

  if (loading) return <div className="p-4">加载中...</div>
  if (error) return <div className="p-4 text-red-500">{error}</div>

  return (
    <div className="container mx-auto p-4">
      <h2 className="text-xl font-bold mb-4">我的壁纸</h2>
      
      {wallpapers.length === 0 ? (
        <p>暂无壁纸，快去生成一张吧！</p >
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {wallpapers.map((wallpaper) => (
            <div 
              key={wallpaper.id} 
              className="bg-white rounded-lg shadow-md overflow-hidden"
            >
              <img
                src={wallpaper.image_url}
                alt="生成的壁纸"
                className="w-full h-48 object-cover"
              />
              <div className="p-2 text-sm text-gray-600">
                {new Date(wallpaper.created_at).toLocaleDateString()}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}