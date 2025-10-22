import { X, Image, ChevronDown } from 'lucide-react';
import { motion } from 'framer-motion';

interface CameraScreenProps {
  onClose: () => void;
  onCapture: () => void;
  selectedGym?: string;
  onGymClick?: () => void;
}

export function CameraScreen({ onClose, onCapture, selectedGym = '趣野攀岩', onGymClick }: CameraScreenProps) {
  const today = new Date();
  const month = today.getMonth() + 1;
  const day = today.getDate();

  return (
    <motion.div 
      className="fixed inset-0 bg-black z-50 flex flex-col"
      initial={{ y: '100%' }}
      animate={{ y: 0 }}
      exit={{ y: '100%' }}
      transition={{ 
        type: 'spring', 
        damping: 30, 
        stiffness: 300,
        mass: 0.8
      }}
    >
      {/* 顶部工具栏 */}
      <div className="pt-safe-top px-6 py-6">
        <div className="flex items-center justify-between">
          {/* 左侧日期 */}
          <div className="text-white text-lg">
            {month}月 {day}
          </div>

          {/* 中间岩馆选择按钮 */}
          <button
            onClick={() => {
              console.log('岩馆按钮被点击了！');
              console.log('onGymClick 是否存在:', !!onGymClick);
              if (onGymClick) {
                console.log('准备调用 onGymClick');
                onGymClick();
                console.log('onGymClick 调用完成');
              } else {
                console.log('onGymClick 不存在！');
              }
            }}
            className="flex items-center gap-1.5 text-white transition-opacity active:opacity-60"
          >
            <span className="text-base font-medium">{selectedGym}</span>
            <ChevronDown className="w-5 h-5" />
          </button>

          {/* 右侧占位 */}
          <div className="w-16" />
        </div>
      </div>

      {/* 相机预览区域 */}
      <div className="flex-1 relative flex flex-col items-center justify-center px-8">
        {/* 取景框 - 四个角落 */}
        <motion.div 
          className="relative w-64" 
          style={{ aspectRatio: '3/4' }}
          initial={{ scale: 0.85, opacity: 0 }}
          animate={{ 
            scale: [0.85, 1, 0.98, 1],
            opacity: 1
          }}
          transition={{
            duration: 0.8,
            delay: 0.2,
            times: [0, 0.5, 0.75, 1],
            ease: "easeOut"
          }}
        >
          {/* 左上角 */}
          <motion.div 
            className="absolute top-0 left-0"
            animate={{ 
              opacity: [0.95, 1, 0.95],
            }}
            transition={{
              duration: 2.5,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          >
            <svg width="50" height="50" viewBox="0 0 50 50" fill="none">
              <path 
                d="M 12 2 Q 2 2 2 12 L 2 28" 
                stroke="white" 
                strokeWidth="2" 
                strokeLinecap="round"
              />
              <path 
                d="M 2 12 L 28 12 M 12 2 L 12 28" 
                stroke="white" 
                strokeWidth="2" 
                strokeLinecap="round"
                opacity="0"
              />
              <path 
                d="M 12 2 L 28 2" 
                stroke="white" 
                strokeWidth="2" 
                strokeLinecap="round"
              />
            </svg>
          </motion.div>

          {/* 右上角 */}
          <motion.div 
            className="absolute top-0 right-0"
            animate={{ 
              opacity: [0.95, 1, 0.95],
            }}
            transition={{
              duration: 2.5,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 0.3
            }}
          >
            <svg width="50" height="50" viewBox="0 0 50 50" fill="none">
              <path 
                d="M 38 2 Q 48 2 48 12 L 48 28" 
                stroke="white" 
                strokeWidth="2" 
                strokeLinecap="round"
              />
              <path 
                d="M 38 2 L 22 2" 
                stroke="white" 
                strokeWidth="2" 
                strokeLinecap="round"
              />
            </svg>
          </motion.div>

          {/* 左下角 */}
          <motion.div 
            className="absolute bottom-0 left-0"
            animate={{ 
              opacity: [0.95, 1, 0.95],
            }}
            transition={{
              duration: 2.5,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 0.6
            }}
          >
            <svg width="50" height="50" viewBox="0 0 50 50" fill="none">
              <path 
                d="M 12 48 Q 2 48 2 38 L 2 22" 
                stroke="white" 
                strokeWidth="2" 
                strokeLinecap="round"
              />
              <path 
                d="M 12 48 L 28 48" 
                stroke="white" 
                strokeWidth="2" 
                strokeLinecap="round"
              />
            </svg>
          </motion.div>

          {/* 右下角 */}
          <motion.div 
            className="absolute bottom-0 right-0"
            animate={{ 
              opacity: [0.95, 1, 0.95],
            }}
            transition={{
              duration: 2.5,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 0.9
            }}
          >
            <svg width="50" height="50" viewBox="0 0 50 50" fill="none">
              <path 
                d="M 38 48 Q 48 48 48 38 L 48 22" 
                stroke="white" 
                strokeWidth="2" 
                strokeLinecap="round"
              />
              <path 
                d="M 38 48 L 22 48" 
                stroke="white" 
                strokeWidth="2" 
                strokeLinecap="round"
              />
            </svg>
          </motion.div>
        </motion.div>

        {/* 提示文字 */}
        <div className="mt-8">
          <p className="text-white text-sm opacity-60">请将物体置于框内</p>
        </div>
      </div>

      {/* 底部操作栏 */}
      <div className="pb-safe-bottom px-8 pb-8">
        <div className="flex items-center justify-between mb-5">
          {/* 取消按钮 */}
          <button
            onClick={onClose}
            className="w-12 h-12 flex items-center justify-center text-white transition-opacity active:opacity-60"
          >
            <X className="w-7 h-7" strokeWidth={2} />
          </button>

          {/* 拍照按钮 - 简洁的白色圆形 */}
          <motion.button
            onClick={onCapture}
            className="relative flex items-center justify-center"
            whileTap={{ scale: 0.9 }}
          >
            <div 
              className="w-20 h-20 bg-white rounded-full"
              style={{
                boxShadow: '0 0 0 3px rgba(255, 255, 255, 0.3)',
              }}
            />
          </motion.button>

          {/* 相册按钮 */}
          <button
            className="w-12 h-12 flex items-center justify-center text-white transition-opacity active:opacity-60"
          >
            <Image className="w-6 h-6" strokeWidth={2} />
          </button>
        </div>

        {/* 手势指示器 */}
        <div className="flex justify-center">
          <div className="w-32 h-1 bg-white rounded-full opacity-25" />
        </div>
      </div>
    </motion.div>
  );
}
