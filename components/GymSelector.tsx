import { useState, useRef, useEffect } from 'react';
import { ChevronLeft } from 'lucide-react';
import { motion, useMotionValue, useTransform } from 'framer-motion';

interface Gym {
  id: string;
  name: string;
  distance: string;
  image: string;
  tags: string[];
}

interface GymSelectorProps {
  isOpen: boolean;
  onClose: () => void;
  onSelect: (gymName: string) => void;
  currentGym: string;
}

export function GymSelector({ isOpen, onClose, onSelect, currentGym }: GymSelectorProps) {
  const [scrollY, setScrollY] = useState(0);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const gyms: Gym[] = [
    {
      id: '1',
      name: '天府大悦城旗舰店',
      distance: '离你1227.4公里',
      image: 'https://images.unsplash.com/photo-1679810125053-aef27326011f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjbGltYmluZyUyMGd5bSUyMGludGVyaW9yfGVufDF8fHx8MTc2MTEyMTYzNHww&ixlib=rb-4.1.0&q=80&w=1080',
      tags: ['运动攀', '攀石 / 100'],
    },
    {
      id: '2',
      name: '金牛凯德广场店',
      distance: '离你233.6公里',
      image: 'https://images.unsplash.com/photo-1517599652-86163851f0de?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyb2NrJTIwY2xpbWJpbmclMjB3YWxsfGVufDF8fHx8MTc2MTEyMTYzM3ww&ixlib=rb-4.1.0&q=80&w=1080',
      tags: ['运动攀', '攀石 / 80'],
    },
    {
      id: '3',
      name: '武侯新光天地店',
      distance: '离你108.2公里',
      image: 'https://images.unsplash.com/photo-1679810125053-aef27326011f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjbGltYmluZyUyMGd5bSUyMGludGVyaW9yfGVufDF8fHx8MTc2MTEyMTYzNHww&ixlib=rb-4.1.0&q=80&w=1080',
      tags: ['运动攀', '攀石 / 90'],
    },
    {
      id: '4',
      name: '趣野攀岩（默认岩馆）',
      distance: '离你0公里',
      image: 'https://images.unsplash.com/photo-1517599652-86163851f0de?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyb2NrJTIwY2xpbWJpbmclMjB3YWxsfGVufDF8fHx8MTc2MTEyMTYzM3ww&ixlib=rb-4.1.0&q=80&w=1080',
      tags: ['运动攀', '攀石 / 120'],
    },
    {
      id: '5',
      name: '双流永安梦广场店',
      distance: '离你845.3公里',
      image: 'https://images.unsplash.com/photo-1679810125053-aef27326011f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjbGltYmluZyUyMGd5bSUyMGludGVyaW9yfGVufDF8fHx8MTc2MTEyMTYzNHww&ixlib=rb-4.1.0&q=80&w=1080',
      tags: ['运动攀', '攀石 / 75'],
    },
  ];

  const handleSelectGym = (gymName: string) => {
    onSelect(gymName);
    onClose();
  };

  // 监听滚动事件
  useEffect(() => {
    const scrollContainer = scrollContainerRef.current;
    if (!scrollContainer) return;

    const handleScroll = () => {
      setScrollY(scrollContainer.scrollTop);
    };

    scrollContainer.addEventListener('scroll', handleScroll);
    return () => scrollContainer.removeEventListener('scroll', handleScroll);
  }, []);

  // 计算地图高度，最小64px，最大288px (h-72)
  const maxHeight = 288;
  const minHeight = 64;
  const mapHeight = Math.max(minHeight, maxHeight - scrollY);
  
  // 计算地图内容透明度
  const contentOpacity = Math.max(0, Math.min(1, (mapHeight - minHeight) / (maxHeight - minHeight)));

  if (!isOpen) return null;

  return (
    <>
      {/* 背景遮罩 */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 bg-black/20 z-[60]"
      />

      {/* 主界面 */}
      <motion.div
        initial={{ y: '-100%' }}
        animate={{ y: 0 }}
        exit={{ y: '-100%' }}
        transition={{ type: 'spring', damping: 30, stiffness: 300 }}
        className="fixed inset-0 z-[70] flex flex-col bg-white max-w-md mx-auto"
      >
        {/* 顶部导航栏 - 固定 */}
        <div className="pt-safe-top bg-white border-b border-gray-100 relative z-10">
          <div className="h-14 flex items-center justify-between px-4">
            <button
              onClick={onClose}
              className="w-10 h-10 flex items-center justify-center -ml-2 transition-colors active:bg-gray-100 rounded-full"
            >
              <ChevronLeft className="w-6 h-6 text-gray-900" />
            </button>
            <h1 className="absolute left-1/2 -translate-x-1/2">选择门店</h1>
            <div className="w-10" />
          </div>
        </div>

        {/* 可滚动内容容器 */}
        <div 
          ref={scrollContainerRef}
          className="flex-1 overflow-y-auto"
          style={{ scrollBehavior: 'smooth' }}
        >
          {/* 地图区域 - 可收起 */}
          <div 
            className="relative bg-gradient-to-br from-blue-50 via-gray-50 to-green-50 overflow-hidden transition-all duration-300 ease-out"
            style={{ height: `${mapHeight}px` }}
          >
            {/* 地图背景 - 使用渐变色模拟地图 */}
            <div 
              className="absolute inset-0 transition-opacity duration-300"
              style={{ opacity: contentOpacity }}
            >
              {/* 简单的网格线模拟地图街道 */}
              <svg className="w-full h-full opacity-15" viewBox="0 0 400 288" preserveAspectRatio="xMidYMid slice">
                <defs>
                  <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                    <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#6b7280" strokeWidth="0.5"/>
                  </pattern>
                </defs>
                <rect width="400" height="288" fill="url(#grid)" />
                
                {/* 模拟街道 */}
                <path d="M 50 100 Q 150 120 250 100" stroke="#94a3b8" strokeWidth="4" fill="none" opacity="0.5"/>
                <path d="M 100 50 L 100 238" stroke="#94a3b8" strokeWidth="3.5" fill="none" opacity="0.4"/>
                <path d="M 200 30 L 200 258" stroke="#94a3b8" strokeWidth="4" fill="none" opacity="0.5"/>
                <path d="M 300 60 L 300 228" stroke="#94a3b8" strokeWidth="3" fill="none" opacity="0.4"/>
                <path d="M 30 180 L 370 180" stroke="#94a3b8" strokeWidth="3.5" fill="none" opacity="0.4"/>
              </svg>
            </div>

            {/* 岩馆位置标记 */}
            <div style={{ opacity: contentOpacity }} className="transition-opacity duration-300">
              <GymMarker style={{ left: '25%', top: '35%' }} />
              <GymMarker style={{ left: '50%', top: '45%' }} />
              <GymMarker style={{ left: '60%', top: '30%' }} />
              <GymMarker style={{ left: '70%', top: '50%' }} />
              <GymMarker style={{ left: '55%', top: '70%' }} />
            </div>

            {/* 地区标签 */}
            <div 
              style={{ opacity: contentOpacity }} 
              className="absolute inset-0 transition-opacity duration-300"
            >
              <div className="absolute left-4 top-4 bg-white/95 backdrop-blur-md px-3 py-1.5 rounded-full shadow-sm text-xs text-gray-700">
                新都区
              </div>
              <div className="absolute right-4 top-12 bg-white/95 backdrop-blur-md px-3 py-1.5 rounded-full shadow-sm text-xs text-gray-700">
                金牛凯德店
              </div>
              <div className="absolute left-8 top-20 bg-white/95 backdrop-blur-md px-3 py-1.5 rounded-full shadow-sm text-xs text-gray-700">
                武侯区
              </div>
              <div className="absolute left-1/4 bottom-16 bg-white/95 backdrop-blur-md px-3 py-1.5 rounded-full shadow-sm text-xs text-gray-700">
                双流区
              </div>
              <div className="absolute right-8 bottom-8 bg-white/95 backdrop-blur-md px-3 py-1.5 rounded-full shadow-sm text-xs text-gray-700">
                龙泉驿
              </div>
            </div>

            {/* 腾讯地图标识 */}
            <div 
              style={{ opacity: contentOpacity }} 
              className="absolute right-3 bottom-3 flex items-center gap-1.5 bg-white/90 backdrop-blur-sm px-2 py-1 rounded text-xs text-gray-600 transition-opacity duration-300"
            >
              <div className="w-3.5 h-3.5 bg-blue-500 rounded-sm flex items-center justify-center">
                <span className="text-white text-[8px]">T</span>
              </div>
              <span>腾讯地图</span>
            </div>
          </div>

          {/* 门店列表 */}
          <div className="bg-[#f8f9fa] pb-safe-bottom">
            <div className="px-5 pt-5 pb-3">
              <h2 className="text-gray-900">共{gyms.length}家门店</h2>
            </div>

            <div className="space-y-4 px-5 pb-6">
              {gyms.map((gym, index) => (
                <motion.button
                  key={gym.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  onClick={() => handleSelectGym(gym.name)}
                  className="w-full bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-md transition-all active:scale-[0.98]"
                >
                  {/* 门店图片 */}
                  <div className="h-44 overflow-hidden bg-gray-100">
                    <img
                      src={gym.image}
                      alt={gym.name}
                      className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                    />
                  </div>

                  {/* 门店信息 */}
                  <div className="p-5">
                    <div className="flex items-start justify-between mb-3.5">
                      <h3 className="flex-1 text-left text-gray-900">{gym.name}</h3>
                      <div className="flex items-center gap-0.5 text-sm text-gray-400 ml-3 flex-shrink-0">
                        <span className="text-xs">{gym.distance}</span>
                        <ChevronLeft className="w-3.5 h-3.5 rotate-180" />
                      </div>
                    </div>

                    {/* 标签 */}
                    <div className="flex items-center gap-2">
                      {gym.tags.map((tag, index) => (
                        <div
                          key={index}
                          className="flex items-center gap-1.5 px-3 py-1.5 bg-gray-50 rounded-xl border border-gray-100"
                        >
                          {index === 0 && (
                            <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
                              <rect x="3" y="3" width="10" height="10" rx="2" fill="currentColor" className="text-gray-600" opacity="0.1"/>
                              <path d="M8 5L8 11M5 8L11 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" className="text-gray-600"/>
                            </svg>
                          )}
                          {index === 1 && (
                            <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
                              <circle cx="8" cy="8" r="5" fill="currentColor" className="text-gray-600" opacity="0.1"/>
                              <circle cx="8" cy="8" r="3" stroke="currentColor" strokeWidth="1.5" className="text-gray-600"/>
                            </svg>
                          )}
                          <span className="text-xs text-gray-600">{tag}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.button>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </>
  );
}

// 岩馆位置标记组件
function GymMarker({ style }: { style: React.CSSProperties }) {
  return (
    <motion.div 
      className="absolute -translate-x-1/2 -translate-y-full" 
      style={style}
      initial={{ scale: 0, y: -20 }}
      animate={{ scale: 1, y: 0 }}
      transition={{ type: 'spring', damping: 12, stiffness: 200 }}
    >
      <svg width="36" height="44" viewBox="0 0 36 44" fill="none">
        {/* 标记阴影 */}
        <ellipse cx="18" cy="42" rx="5" ry="1.5" fill="#000" opacity="0.15"/>
        
        {/* 标记主体 */}
        <path
          d="M18 0C10.8203 0 5 5.8203 5 13C5 20.1797 18 38 18 38C18 38 31 20.1797 31 13C31 5.8203 25.1797 0 18 0Z"
          fill="url(#markerGradient)"
        />
        
        <defs>
          <linearGradient id="markerGradient" x1="18" y1="0" x2="18" y2="38" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#3b82f6" />
            <stop offset="100%" stopColor="#2563eb" />
          </linearGradient>
        </defs>
        
        {/* 内部白色圆 */}
        <circle cx="18" cy="13" r="7" fill="white" opacity="0.95"/>
        
        {/* 内部图标 - 简化的攀岩符号 */}
        <g transform="translate(18, 13)">
          <circle cx="0" cy="-2" r="1.5" fill="#2563eb"/>
          <path d="M-2 0 L2 0 M0 0 L-1 3 M0 0 L1 3" stroke="#2563eb" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
        </g>
      </svg>
    </motion.div>
  );
}
