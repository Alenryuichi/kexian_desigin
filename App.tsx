import { useState } from 'react';
import { BottomNav } from './components/BottomNav';
import { RoutesScreen } from './components/RoutesScreen';
import { EmptyTab } from './components/EmptyTab';
import { CameraScreen } from './components/CameraScreen';
import { GymSelector } from './components/GymSelector';
import { AnimatePresence } from 'framer-motion';

type CameraButtonState = 'normal' | 'floating' | 'capturing';

export default function App() {
  const [activeTab, setActiveTab] = useState('routes');
  const [showBottomNav, setShowBottomNav] = useState(true);
  const [cameraButtonState, setCameraButtonState] = useState<CameraButtonState>('normal');
  const [selectedGym, setSelectedGym] = useState('趣野攀岩');
  const [showGymSelector, setShowGymSelector] = useState(false);

  // 处理 tab 切换
  const handleTabChange = (tab: string) => {
    setActiveTab(tab);

    if (tab === 'routes') {
      // 第一次点击磕线 tab，如果当前不在 routes 页面，则进入浮动状态
      if (activeTab !== 'routes') {
        setCameraButtonState('floating');
      } else if (cameraButtonState === 'normal') {
        // 已经在 routes 页面，第一次点击进入浮动状态
        setCameraButtonState('floating');
      } else if (cameraButtonState === 'floating') {
        // 第二次点击，进入拍照状态
        setCameraButtonState('capturing');
      }
    } else {
      // 切换到其他 tab，重置相机按钮状态
      setCameraButtonState('normal');
    }
  };

  // 处理相机关闭
  const handleCameraClose = () => {
    setCameraButtonState('floating');
  };

  // 处理拍照完成
  const handleCapture = () => {
    // TODO: 处理拍照逻辑
    setCameraButtonState('floating');
  };

  const handleSelectGym = (gymName: string) => {
    setSelectedGym(gymName);
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'routes':
        return (
          <RoutesScreen
            onDetailViewChange={setShowBottomNav}
            selectedGym={selectedGym}
            onGymClick={() => setShowGymSelector(true)}
            onSelectGym={handleSelectGym}
          />
        );
      case 'discover':
        return <EmptyTab title="发现" />;
      case 'training':
        return <EmptyTab title="训练" />;
      case 'profile':
        return <EmptyTab title="我的" />;
      default:
        return (
          <RoutesScreen
            onDetailViewChange={setShowBottomNav}
            selectedGym={selectedGym}
            onGymClick={() => setShowGymSelector(true)}
            onSelectGym={handleSelectGym}
          />
        );
    }
  };

  return (
    <div className="h-screen w-screen max-w-md mx-auto bg-[#f5f5f7] overflow-hidden flex flex-col">
      {/* 主内容区 */}
      <div className="flex-1 overflow-hidden">
        {renderContent()}
      </div>

      {/* 相机页面 */}
      {cameraButtonState === 'capturing' && (
        <CameraScreen
          onClose={handleCameraClose}
          onCapture={handleCapture}
          selectedGym={selectedGym}
          onGymClick={() => setShowGymSelector(true)}
        />
      )}

      {/* 底部导航栏 - 仅在非详情页显示 */}
      {showBottomNav && (
        <BottomNav
          activeTab={activeTab}
          onTabChange={handleTabChange}
          cameraButtonState={cameraButtonState}
          onCameraButtonClick={() => {
            if (cameraButtonState === 'floating') {
              setCameraButtonState('capturing');
            }
          }}
        />
      )}

      {/* 岩馆选择界面 */}
      <AnimatePresence>
        {showGymSelector && (
          <GymSelector
            isOpen={showGymSelector}
            onClose={() => setShowGymSelector(false)}
            onSelect={handleSelectGym}
            currentGym={selectedGym}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
