import { ChevronLeft, Zap, CheckCircle, XCircle, Edit3 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useState, useRef, useEffect } from 'react';

interface Route {
  id: string;
  name: string;
  image: string;
}

interface DayRecord {
  date: string;
  displayDate: string;
  count: number;
  description: string;
  routes: Route[];
}

interface RouteDetailProps {
  allDays: DayRecord[];
  initialDate: string;
  onBack: () => void;
}

interface RouteData {
  difficulty: string;
  status: 'flash' | 'complete' | 'fail' | null;
}

export function RouteDetail({ allDays, initialDate, onBack }: RouteDetailProps) {
  const [flippedCards, setFlippedCards] = useState<Record<string, boolean>>({});
  const [editingRoute, setEditingRoute] = useState<Route | null>(null);
  const [routeData, setRouteData] = useState<Record<string, RouteData>>({});
  const [centerDifficultyIndex, setCenterDifficultyIndex] = useState(0);
  const [currentDisplayDate, setCurrentDisplayDate] = useState('');
  const difficultyScrollRef = useRef<HTMLDivElement>(null);
  const scrollTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const isAutoScrollingRef = useRef(false);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const dateRefs = useRef<Record<string, HTMLDivElement | null>>({});
  const observerRef = useRef<IntersectionObserver | null>(null);

  // 贴纸随机旋转角度
  const getRotation = (id: string) => {
    const rotations = [-6, -3, 4, -5, 3, -4, 5, -2, 6, -7];
    const index = parseInt(id) || 0;
    return rotations[index % rotations.length];
  };

  // 标题旋转角度（比照片旋转小一些）
  const getTextRotation = (id: string) => {
    const rotations = [-2, -1, 1, -1.5, 1.5, -1, 2, -0.5, 1.5, -2];
    const index = parseInt(id) || 0;
    return rotations[index % rotations.length];
  };

  // 胶带位置（随机在照片顶部）
  const getTapePosition = (id: string) => {
    const positions = ['25%', '35%', '45%', '55%', '65%', '75%', '30%', '70%', '40%', '60%'];
    const index = parseInt(id) || 0;
    return positions[index % positions.length];
  };

  // 胶带倾斜角度
  const getTapeRotation = (id: string) => {
    const rotations = [-8, -5, 5, -10, 8, -6, 10, -4, 6, -9];
    const index = parseInt(id) || 0;
    return rotations[index % rotations.length];
  };

  // 胶带颜色（米白、浅黄等）
  const getTapeColor = (id: string) => {
    const colors = [
      'rgba(255, 250, 240, 0.85)', // 米白
      'rgba(255, 248, 220, 0.85)', // 浅黄
      'rgba(245, 245, 220, 0.85)', // 米色
      'rgba(250, 250, 235, 0.85)', // 浅米
    ];
    const index = parseInt(id) || 0;
    return colors[index % colors.length];
  };

  // 难度等级配置
  const difficultyLevels = ['v0', 'v1', 'v2', 'v3', 'v4', 'v5', 'v6', 'v7', 'v8'];

  // 获取难度颜色
  const getDifficultyColor = (difficulty: string) => {
    const level = parseInt(difficulty.replace('v', ''));
    if (level <= 2) return 'bg-gradient-to-r from-green-400 to-green-500';
    if (level <= 4) return 'bg-gradient-to-r from-yellow-400 to-yellow-500';
    if (level <= 6) return 'bg-gradient-to-r from-orange-400 to-orange-500';
    return 'bg-gradient-to-r from-red-400 to-red-500';
  };

  // 翻转卡片
  const handleCardClick = (routeId: string) => {
    setFlippedCards(prev => ({
      ...prev,
      [routeId]: !prev[routeId]
    }));
  };

  // 选择难度
  const handleDifficultySelect = (routeId: string, difficulty: string) => {
    setRouteData(prev => ({
      ...prev,
      [routeId]: {
        ...prev[routeId],
        difficulty
      }
    }));
  };

  // 选择状态
  const handleStatusSelect = (routeId: string, status: 'flash' | 'complete' | 'fail') => {
    setRouteData(prev => ({
      ...prev,
      [routeId]: {
        ...prev[routeId],
        status: prev[routeId]?.status === status ? null : status
      }
    }));
  };

  // 打开编辑弹窗
  const handleEdit = (route: Route, e: React.MouseEvent) => {
    e.stopPropagation(); // 阻止卡片翻转
    setEditingRoute(route);
  };

  // 关闭编辑弹窗
  const handleCloseEdit = () => {
    setEditingRoute(null);
  };

  // 初始化难度滚动位置
  useEffect(() => {
    if (editingRoute && difficultyScrollRef.current) {
      const currentDifficulty = routeData[editingRoute.id]?.difficulty;
      const scrollContainer = difficultyScrollRef.current;
      const itemWidth = 80;
      const containerWidth = scrollContainer.clientWidth;
      
      let targetIndex = 0; // 默认第一个选项
      
      if (currentDifficulty) {
        const index = difficultyLevels.indexOf(currentDifficulty);
        if (index !== -1) {
          targetIndex = index;
        }
      }
      
      // 设置中心索引
      setCenterDifficultyIndex(targetIndex);
      
      // 立即设置初始位置，不触发滚动事件
      const scrollPosition = targetIndex * itemWidth - containerWidth / 2 + itemWidth / 2;
      isAutoScrollingRef.current = true;
      scrollContainer.scrollLeft = scrollPosition;
      
      // 延迟重置标志，确保初始化滚动不触发事件处理
      setTimeout(() => {
        isAutoScrollingRef.current = false;
      }, 100);
    }
  }, [editingRoute]);

  // 处理难度滚动
  const handleDifficultyScroll = () => {
    if (!difficultyScrollRef.current || !editingRoute) return;

    const scrollContainer = difficultyScrollRef.current;
    const containerWidth = scrollContainer.clientWidth;
    const scrollLeft = scrollContainer.scrollLeft;
    const itemWidth = 80;
    
    // 实时计算中心位置对应的索引并更新视觉状态
    const centerPosition = scrollLeft + containerWidth / 2;
    const centerIndex = Math.round(centerPosition / itemWidth);
    const clampedIndex = Math.max(0, Math.min(centerIndex, difficultyLevels.length - 1));
    
    // 立即更新中心索引以实时高亮
    setCenterDifficultyIndex(clampedIndex);

    // 如果是自动滚动，不触发吸附逻辑
    if (isAutoScrollingRef.current) return;

    // 清除之前的定时器
    if (scrollTimeoutRef.current) {
      clearTimeout(scrollTimeoutRef.current);
    }

    // 延迟判断滚动停止后的吸附
    scrollTimeoutRef.current = setTimeout(() => {
      if (!difficultyScrollRef.current || !editingRoute) return;

      const scrollContainer = difficultyScrollRef.current;
      const containerWidth = scrollContainer.clientWidth;
      const scrollLeft = scrollContainer.scrollLeft;
      const itemWidth = 80;
      
      // 计算中心位置对应的索引
      const centerPosition = scrollLeft + containerWidth / 2;
      const centerIndex = Math.round(centerPosition / itemWidth);
      const clampedIndex = Math.max(0, Math.min(centerIndex, difficultyLevels.length - 1));
      
      // 保存选择
      const selectedDifficulty = difficultyLevels[clampedIndex];
      handleDifficultySelect(editingRoute.id, selectedDifficulty);

      // 吸附到中心位置
      const targetScroll = clampedIndex * itemWidth - containerWidth / 2 + itemWidth / 2;
      
      // 标记为自动滚动
      isAutoScrollingRef.current = true;
      scrollContainer.scrollTo({
        left: targetScroll,
        behavior: 'smooth'
      });
      
      // 滚动完成后重置标志
      setTimeout(() => {
        isAutoScrollingRef.current = false;
      }, 300);
    }, 100);
  };

  // 初始化滚动定位和 Intersection Observer
  useEffect(() => {
    // 滚动到初始日期
    const initialDay = allDays.find(d => d.date === initialDate);
    if (initialDay && dateRefs.current[initialDate]) {
      setTimeout(() => {
        dateRefs.current[initialDate]?.scrollIntoView({
          behavior: 'smooth',
          block: 'start',
        });
      }, 100);
      setCurrentDisplayDate(initialDay.displayDate);
    }

    // 设置 Intersection Observer 监听日期区域
    if (scrollContainerRef.current) {
      observerRef.current = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting && entry.intersectionRatio > 0.3) {
              const dateKey = entry.target.getAttribute('data-date');
              if (dateKey) {
                const day = allDays.find(d => d.date === dateKey);
                if (day) {
                  setCurrentDisplayDate(day.displayDate);
                }
              }
            }
          });
        },
        {
          root: scrollContainerRef.current,
          rootMargin: '-100px 0px -50% 0px',
          threshold: [0, 0.3, 0.5, 0.7, 1],
        }
      );

      // 观察所有日期区域
      Object.values(dateRefs.current).forEach((ref) => {
        if (ref && observerRef.current) {
          observerRef.current.observe(ref);
        }
      });
    }

    // 清理
    return () => {
      if (observerRef.current) {
        observerRef.current.disconnect();
      }
    };
  }, [allDays, initialDate]);

  return (
    <div 
      className="h-full flex flex-col bg-[#f5f5f7]"
      style={{
        backgroundImage: 'radial-gradient(circle, #d1d1d6 1px, transparent 1px)',
        backgroundSize: '20px 20px',
      }}
    >
      {/* 顶部导航栏 - 固定 */}
      <div 
        className="sticky top-0 z-20 bg-[#f5f5f7]"
        style={{
          backgroundImage: 'radial-gradient(circle, #d1d1d6 1px, transparent 1px)',
          backgroundSize: '20px 20px',
        }}
      >
        <div className="pt-safe-top">
          <div className="h-14 flex items-center px-4">
            <button
              onClick={onBack}
              className="w-10 h-10 flex items-center justify-center -ml-2"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
          </div>

          {/* 动态日期标题区域 */}
          <div className="px-6 pb-4">
            <h1 
              className="text-4xl mb-1"
              style={{ fontFamily: "'Shadows Into Light', cursive" }}
            >
              {currentDisplayDate}
            </h1>
            <p 
              className="text-gray-500"
              style={{ fontFamily: "'Shadows Into Light', cursive" }}
            >
              {allDays.find(d => d.displayDate === currentDisplayDate)?.count || 0}条线路
            </p>
          </div>
        </div>
      </div>

      {/* 可滚动内容 */}
      <div 
        ref={scrollContainerRef}
        className="flex-1 overflow-y-auto"
        style={{ paddingBottom: 'calc(100vh - 300px)' }}
      >
        <div className="px-6 space-y-12">
          {allDays.map((day) => (
            <div 
              key={day.date}
              ref={(el) => { dateRefs.current[day.date] = el; }}
              data-date={day.date}
              className="scroll-mt-32"
            >
              {/* 日期标题 */}
              <h2 
                className="text-3xl mb-6"
                style={{ fontFamily: "'Shadows Into Light', cursive" }}
              >
                {day.displayDate}
              </h2>

              {/* 路线网格 - 拍立得贴纸风格 */}
              <div className="grid grid-cols-2 gap-8">
                {day.routes.map((route, index) => (
                  <motion.div
                    key={route.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="flex justify-center"
                    style={{ perspective: '1000px' }}
                  >
                    {/* 拍立得贴纸容器 */}
                    <div 
                      className="relative"
                      style={{
                        transform: `rotate(${getRotation(route.id)}deg)`,
                      }}
                    >
                      {/* 胶带 */}
                      <div 
                        className="absolute -top-2 z-10"
                        style={{
                          left: getTapePosition(route.id),
                          transform: `translateX(-50%) rotate(${getTapeRotation(route.id)}deg)`,
                        }}
                      >
                        <div 
                          className="w-16 h-6 rounded-sm"
                          style={{
                            backgroundColor: getTapeColor(route.id),
                            boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1), inset 0 0 0 1px rgba(255, 255, 255, 0.3)',
                            backdropFilter: 'blur(2px)',
                          }}
                        />
                      </div>
                      
                      {/* 翻转容器 */}
                      <motion.div
                        className="relative"
                        style={{ 
                          transformStyle: 'preserve-3d',
                        }}
                        animate={{ 
                          rotateY: flippedCards[route.id] ? 180 : 0 
                        }}
                        transition={{ 
                          duration: 0.6,
                          ease: [0.4, 0, 0.2, 1]
                        }}
                      >
                        {/* 卡片正面 */}
                        <motion.div 
                          className="bg-white p-3 pb-8 rounded-xl shadow-lg cursor-pointer"
                          style={{ 
                            backfaceVisibility: 'hidden',
                          }}
                          onClick={() => handleCardClick(route.id)}
                        >
                          {/* 照片区域 */}
                          <div className="w-full aspect-square rounded-lg overflow-hidden bg-gray-100 mb-3">
                            <img
                              src={route.image}
                              alt={route.name}
                              className="w-full h-full object-cover"
                            />
                          </div>
                          
                          {/* 标题区域（贴纸风格手写效果） */}
                          <div className="text-center px-1">
                            <span 
                              className="text-sm inline-block"
                              style={{
                                transform: `rotate(${getTextRotation(route.id)}deg)`,
                                fontFamily: "'Architects Daughter', cursive",
                              }}
                            >
                              {route.name}
                            </span>
                          </div>
                        </motion.div>

                        {/* 卡片背面 */}
                        <motion.div 
                          className="absolute inset-0 bg-white p-3 pb-8 rounded-xl shadow-lg cursor-pointer"
                          style={{ 
                            backfaceVisibility: 'hidden',
                            rotateY: 180,
                          }}
                          onClick={() => handleCardClick(route.id)}
                        >
                          {/* 修改按钮 */}
                          <button
                            onClick={(e) => handleEdit(route, e)}
                            className="absolute top-2 right-2 z-10 p-1 active:scale-90 transition-transform"
                          >
                            <Edit3 className="w-5 h-5 text-blue-500" />
                          </button>

                          <div className="h-full flex flex-col items-center justify-center gap-4 px-4">
                            {/* 空状态提示文案 */}
                            {!routeData[route.id]?.difficulty && !routeData[route.id]?.status && (
                              <div className="flex flex-col items-center gap-3 text-center">
                                <p 
                                  className="text-gray-400 text-base leading-relaxed"
                                  style={{ 
                                    fontFamily: "'Architects Daughter', cursive",
                                    transform: 'rotate(-1deg)'
                                  }}
                                >
                                  每一次攀登<br />都值得被记录
                                </p>
                                <p 
                                  className="text-gray-300 text-sm"
                                  style={{ 
                                    fontFamily: "'Architects Daughter', cursive",
                                    transform: 'rotate(0.5deg)'
                                  }}
                                >
                                  点击编辑按钮开始吧~
                                </p>
                              </div>
                            )}
                            
                            {/* 难度显示 */}
                            {routeData[route.id]?.difficulty && (
                              <div className="flex flex-col items-center gap-2">
                                <span 
                                  className="text-xs text-gray-500"
                                  style={{ fontFamily: "'Architects Daughter', cursive" }}
                                >
                                  难度
                                </span>
                                <div 
                                  className={`px-6 py-2 rounded-full text-white shadow-md ${getDifficultyColor(routeData[route.id].difficulty)}`}
                                >
                                  {routeData[route.id].difficulty.toUpperCase()}
                                </div>
                              </div>
                            )}
                            
                            {/* 状态显示 */}
                            {routeData[route.id]?.status && (
                              <div className="flex flex-col items-center gap-2">
                                <span 
                                  className="text-xs text-gray-500"
                                  style={{ fontFamily: "'Architects Daughter', cursive" }}
                                >
                                  状态
                                </span>
                                <div className="flex flex-col items-center gap-1">
                                  {routeData[route.id].status === 'flash' && (
                                    <>
                                      <div className="w-14 h-14 bg-orange-500 rounded-full flex items-center justify-center shadow-md">
                                        <Zap className="w-7 h-7 text-white" />
                                      </div>
                                      <span className="text-xs text-gray-600">闪攀</span>
                                    </>
                                  )}
                                  {routeData[route.id].status === 'complete' && (
                                    <>
                                      <div className="w-14 h-14 bg-green-500 rounded-full flex items-center justify-center shadow-md">
                                        <CheckCircle className="w-7 h-7 text-white" />
                                      </div>
                                      <span className="text-xs text-gray-600">完攀</span>
                                    </>
                                  )}
                                  {routeData[route.id].status === 'fail' && (
                                    <>
                                      <div className="w-14 h-14 bg-gray-600 rounded-full flex items-center justify-center shadow-md">
                                        <XCircle className="w-7 h-7 text-white" />
                                      </div>
                                      <span className="text-xs text-gray-600">失败</span>
                                    </>
                                  )}
                                </div>
                              </div>
                            )}
                          </div>
                        </motion.div>
                      </motion.div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 编辑弹窗 */}
      <AnimatePresence>
        {editingRoute && (
          <>
            {/* 背景遮罩 */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/50 z-40"
              onClick={handleCloseEdit}
            />

            {/* 弹窗内容 */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              className="fixed inset-x-4 top-16 max-w-sm mx-auto bg-white rounded-3xl shadow-2xl z-50 overflow-hidden"
              style={{
                maxHeight: '80vh',
              }}
            >
              {/* 顶部照片预览 */}
              <div className="relative h-48 bg-gray-100">
                <img
                  src={editingRoute.image}
                  alt={editingRoute.name}
                  className="w-full h-full object-cover"
                />
                <button
                  onClick={handleCloseEdit}
                  className="absolute top-4 right-4 w-8 h-8 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-lg active:scale-95 transition-transform"
                >
                  <XCircle className="w-5 h-5 text-gray-600" />
                </button>
              </div>

              {/* 内容区域 */}
              <div className="p-6 space-y-6">
                {/* 线路名称 */}
                <div className="text-center">
                  <h3 
                    className="text-xl"
                    style={{ fontFamily: "'Architects Daughter', cursive" }}
                  >
                    {editingRoute.name}
                  </h3>
                </div>

                {/* 难度选择 - 高级简洁风格 */}
                <div className="space-y-4">
                  <label
                    className="block text-center text-sm font-medium text-gray-600"
                  >
                    选择难度
                  </label>
                  <div
                    ref={difficultyScrollRef}
                    onScroll={handleDifficultyScroll}
                    className="relative overflow-x-auto scrollbar-hide"
                    style={{
                      scrollSnapType: 'x mandatory',
                      WebkitOverflowScrolling: 'touch',
                    }}
                  >
                    {/* 中心高亮区域背景 */}
                    <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-24 h-24 rounded-3xl bg-gray-50 pointer-events-none z-0" />

                    <div
                      className="flex gap-3 px-[calc(50%-48px)] py-2"
                      style={{ minWidth: 'fit-content' }}
                    >
                      {difficultyLevels.map((level, index) => (
                        <div
                          key={level}
                          className="flex-shrink-0 w-24 h-24 flex items-center justify-center transition-all duration-300 ease-out"
                          style={{
                            scrollSnapAlign: 'center',
                            transform: centerDifficultyIndex === index ? 'scale(1)' : 'scale(0.75)',
                            opacity: centerDifficultyIndex === index ? 1 : 0.3,
                          }}
                        >
                          <div
                            className={`w-full h-full rounded-3xl flex items-center justify-center transition-all duration-300 ${getDifficultyColor(level)}`}
                            style={{
                              boxShadow: centerDifficultyIndex === index
                                ? '0 8px 32px rgba(0, 0, 0, 0.12)'
                                : 'none',
                            }}
                          >
                            <span
                              className="text-white font-semibold uppercase tracking-wide"
                              style={{
                                fontSize: centerDifficultyIndex === index ? '1.25rem' : '1.125rem',
                                transition: 'font-size 0.3s ease-out'
                              }}
                            >
                              {level}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* 状态选择 */}
                <div className="space-y-3">
                  <label 
                    className="block text-center text-sm text-gray-600"
                    style={{ fontFamily: "'Architects Daughter', cursive" }}
                  >
                    攀登状态
                  </label>
                  <div className="flex justify-center gap-4">
                    <button
                      onClick={() => handleStatusSelect(editingRoute.id, 'flash')}
                      className={`flex flex-col items-center gap-2 p-3 rounded-2xl transition-all ${
                        routeData[editingRoute.id]?.status === 'flash'
                          ? 'bg-orange-50 scale-105'
                          : 'bg-gray-50 scale-100'
                      }`}
                    >
                      <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                        routeData[editingRoute.id]?.status === 'flash'
                          ? 'bg-orange-500'
                          : 'bg-gray-300'
                      }`}>
                        <Zap className="w-6 h-6 text-white" />
                      </div>
                      <span className="text-xs text-gray-600">闪攀</span>
                    </button>

                    <button
                      onClick={() => handleStatusSelect(editingRoute.id, 'complete')}
                      className={`flex flex-col items-center gap-2 p-3 rounded-2xl transition-all ${
                        routeData[editingRoute.id]?.status === 'complete'
                          ? 'bg-green-50 scale-105'
                          : 'bg-gray-50 scale-100'
                      }`}
                    >
                      <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                        routeData[editingRoute.id]?.status === 'complete'
                          ? 'bg-green-500'
                          : 'bg-gray-300'
                      }`}>
                        <CheckCircle className="w-6 h-6 text-white" />
                      </div>
                      <span className="text-xs text-gray-600">完攀</span>
                    </button>

                    <button
                      onClick={() => handleStatusSelect(editingRoute.id, 'fail')}
                      className={`flex flex-col items-center gap-2 p-3 rounded-2xl transition-all ${
                        routeData[editingRoute.id]?.status === 'fail'
                          ? 'bg-gray-100 scale-105'
                          : 'bg-gray-50 scale-100'
                      }`}
                    >
                      <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                        routeData[editingRoute.id]?.status === 'fail'
                          ? 'bg-gray-600'
                          : 'bg-gray-300'
                      }`}>
                        <XCircle className="w-6 h-6 text-white" />
                      </div>
                      <span className="text-xs text-gray-600">失败</span>
                    </button>
                  </div>
                </div>

                {/* 完成按钮 */}
                <button
                  onClick={handleCloseEdit}
                  className="w-full py-3 bg-blue-500 text-white rounded-full active:scale-95 transition-transform"
                >
                  完成
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
