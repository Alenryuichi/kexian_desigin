import { Camera, Compass, Dumbbell, User } from 'lucide-react';
import { motion } from 'framer-motion';

type CameraButtonState = 'normal' | 'floating' | 'capturing';

interface BottomNavProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
  cameraButtonState: CameraButtonState;
  onCameraButtonClick: () => void;
}

export function BottomNav({ activeTab, onTabChange, cameraButtonState, onCameraButtonClick }: BottomNavProps) {
  const tabs = [
    { id: 'routes', label: '磕线', icon: Camera },
    { id: 'discover', label: '发现', icon: Compass },
    { id: 'training', label: '训练', icon: Dumbbell },
    { id: 'profile', label: '我的', icon: User },
  ];

  const isFloating = cameraButtonState === 'floating';

  return (
    <div className="fixed bottom-0 left-0 right-0 safe-area-bottom">
      {/* 底部导航栏背景 */}
      <div className="absolute inset-0 bg-white/80 backdrop-blur-xl border-t border-gray-200/50" />

      <div className="flex items-center justify-around h-20 max-w-md mx-auto px-2 relative">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          const isCameraTab = tab.id === 'routes';

          // 磕线 tab 使用特殊渲染
          if (isCameraTab) {
            return (
              <div key={tab.id} className="flex-1 flex items-center justify-center relative">
                <motion.button
                  onClick={() => {
                    if (isFloating) {
                      onCameraButtonClick();
                    } else {
                      onTabChange(tab.id);
                    }
                  }}
                  className="flex flex-col items-center justify-center relative"
                  animate={{
                    y: isFloating ? -32 : 0,
                  }}
                  transition={{
                    type: "spring",
                    stiffness: 300,
                    damping: 25,
                  }}
                >
                  {/* 浮动状态的圆形容器 */}
                  <motion.div
                    className="relative flex items-center justify-center"
                    animate={{
                      width: isFloating ? 64 : 'auto',
                      height: isFloating ? 64 : 'auto',
                    }}
                    transition={{
                      type: "spring",
                      stiffness: 300,
                      damping: 25,
                    }}
                  >
                    {/* 浮动状态的圆形背景 */}
                    {isFloating && (
                      <motion.div
                        className="absolute inset-0 rounded-full bg-gradient-to-br from-blue-600 via-blue-500 to-blue-700"
                        initial={{ scale: 0, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0, opacity: 0 }}
                        transition={{
                          type: "spring",
                          stiffness: 300,
                          damping: 25,
                        }}
                        style={{
                          boxShadow: '0 8px 32px rgba(37, 99, 235, 0.5), 0 0 0 1px rgba(255, 255, 255, 0.1)',
                        }}
                      />
                    )}

                    {/* 脉冲动画提示 */}
                    {isFloating && (
                      <motion.div
                        className="absolute inset-0 rounded-full bg-gradient-to-br from-blue-600 via-blue-500 to-blue-700"
                        animate={{
                          scale: [1, 1.3],
                          opacity: [0.6, 0],
                        }}
                        transition={{
                          duration: 1.5,
                          repeat: Infinity,
                          ease: "easeOut",
                        }}
                      />
                    )}

                    {/* 图标和文字容器 */}
                    <div className={`flex flex-col items-center justify-center gap-1 relative z-10 ${isFloating ? 'py-0' : 'py-2'}`}>
                      {/* 图标 */}
                      <Icon
                        className={`transition-all ${
                          isFloating ? 'w-7 h-7 text-white' : 'w-6 h-6'
                        } ${
                          !isFloating && (isActive ? 'text-black' : 'text-gray-400')
                        }`}
                      />

                      {/* 文字 - 浮动状态时隐藏 */}
                      {!isFloating && (
                        <span
                          className={`text-xs transition-colors ${
                            isActive ? 'text-black' : 'text-gray-400'
                          }`}
                        >
                          {tab.label}
                        </span>
                      )}
                    </div>
                  </motion.div>

                  {/* 激活指示器 */}
                  {isActive && !isFloating && (
                    <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-1 h-1 bg-black rounded-full" />
                  )}
                </motion.button>
              </div>
            );
          }

          // 其他 tab 正常渲染
          return (
            <button
              key={tab.id}
              onClick={() => onTabChange(tab.id)}
              className="flex flex-col items-center justify-center gap-1 flex-1 py-2 transition-colors"
            >
              <Icon
                className={`w-6 h-6 transition-colors ${
                  isActive ? 'text-black' : 'text-gray-400'
                }`}
              />
              <span
                className={`text-xs transition-colors ${
                  isActive ? 'text-black' : 'text-gray-400'
                }`}
              >
                {tab.label}
              </span>
              {isActive && (
                <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1 h-1 bg-black rounded-full" />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
