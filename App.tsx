import { useState } from 'react';
import { BottomNav } from './components/BottomNav';
import { RoutesScreen } from './components/RoutesScreen';
import { EmptyTab } from './components/EmptyTab';

export default function App() {
  const [activeTab, setActiveTab] = useState('routes');
  const [showBottomNav, setShowBottomNav] = useState(true);

  const renderContent = () => {
    switch (activeTab) {
      case 'routes':
        return <RoutesScreen onDetailViewChange={setShowBottomNav} />;
      case 'discover':
        return <EmptyTab title="发现" />;
      case 'training':
        return <EmptyTab title="训练" />;
      case 'profile':
        return <EmptyTab title="我的" />;
      default:
        return <RoutesScreen onDetailViewChange={setShowBottomNav} />;
    }
  };

  return (
    <div className="h-screen w-screen max-w-md mx-auto bg-[#f5f5f7] overflow-hidden flex flex-col">
      {/* 主内容区 */}
      <div className="flex-1 overflow-hidden">
        {renderContent()}
      </div>

      {/* 底部导航栏 - 仅在非详情页显示 */}
      {showBottomNav && <BottomNav activeTab={activeTab} onTabChange={setActiveTab} />}
    </div>
  );
}
