import { useState, useEffect } from 'react';
import { createClient } from '@/utils/supabase/client';

interface Wallpaper {
  id: number;
  user_id: string;
  prompt: string;
  image_url: string;
  created_at: string;
}

const WallpaperList: React.FC = () => {
  const [wallpapers, setWallpapers] = useState<Wallpaper[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [user, setUser] = useState<any>(null);

  const supabase = createClient();

  useEffect(() => {
    const fetchUserAndWallpapers = async () => {
      setLoading(true);
      setError('');

      try {
        // 获取当前登录用户的信息
        const { data: { user }, error: authError } = await supabase.auth.getUser();

        if (authError || !user) {
          setError('请先登录查看您的壁纸');
          setLoading(false);
          return;
        }

        setUser(user);

        // 读取当前用户的壁纸
        const { data: wallpapers, error: fetchError } = await supabase
          .from('wallpapers')
          .select('*')
          .eq('user_id', user.id)
          .order('created_at', { ascending: false });

        if (fetchError) {
          throw fetchError;
        }

        setWallpapers(wallpapers || []);
      } catch (err: any) {
        setError(`获取壁纸失败: ${err.message}`);
      } finally {
        setLoading(false);
      }
    };

    fetchUserAndWallpapers();
  }, []);

  return (
    <div className="w-full max-w-6xl mx-auto py-8">
      <h2 className="text-2xl font-bold mb-6 text-center text-gray-900 dark:text-white">
        我的壁纸
      </h2>

      {loading ? (
        <div className="flex justify-center items-center py-16">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-indigo-500"></div>
        </div>
      ) : error ? (
        <div className="p-4 text-center text-red-600 dark:text-red-400 bg-red-100 dark:bg-red-900/20 rounded-lg">
          {error}
        </div>
      ) : wallpapers.length === 0 ? (
        <div className="p-4 text-center text-gray-600 dark:text-gray-400 bg-gray-100 dark:bg-gray-800/50 rounded-lg">
          您还没有保存任何壁纸
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {wallpapers.map((wallpaper) => (
            <div key={wallpaper.id} className="group relative overflow-hidden rounded-lg shadow-md">
              <img
                src={wallpaper.image_url}
                alt={wallpaper.prompt}
                className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end">
                <div className="p-3 w-full">
                  <p className="text-white text-sm truncate">
                    {wallpaper.prompt}
                  </p>
                  <p className="text-gray-300 text-xs mt-1">
                    {new Date(wallpaper.created_at).toLocaleDateString()}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default WallpaperList;