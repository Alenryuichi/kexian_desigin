interface RouteCardProps {
  day: {
    displayDate: string;
    description: string;
    routes: Array<{ id: string; name: string; image: string }>;
  };
  onClick: () => void;
  backgroundColor?: string;
}

export function RouteCard({ day, onClick, backgroundColor = 'rgba(163,203,249,0.4)' }: RouteCardProps) {
  // 每张贴纸的随机旋转角度（基于ID保持一致）
  const getRotation = (id: string) => {
    const rotations = [-8, -4, 3, -6, 5, -3, 7, -5];
    const index = parseInt(id) || 0;
    return rotations[index % rotations.length];
  };

  // 胶带位置（随机在照片顶部）
  const getTapePosition = (id: string) => {
    const positions = ['25%', '35%', '45%', '55%', '65%', '75%', '30%', '70%'];
    const index = parseInt(id) || 0;
    return positions[index % positions.length];
  };

  // 胶带倾斜角度
  const getTapeRotation = (id: string) => {
    const rotations = [-8, -5, 5, -10, 8, -6, 10, -4];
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

  return (
    <button
      onClick={onClick}
      className="w-full backdrop-blur-sm rounded-3xl p-6 text-left transition-transform active:scale-98"
      style={{
        backgroundColor: backgroundColor,
      }}
    >
      <h3 className="text-xl mb-2">{day.displayDate}</h3>
      <p className="text-gray-600 text-sm">{day.description}</p>
      
      {/* 拍立得贴纸风格图片网格 */}
      {day.routes.length > 0 && (
        <div className="mt-6 flex justify-center gap-3">
          {day.routes.slice(0, 3).map((route, index) => (
            <div 
              key={route.id} 
              className="relative"
              style={{
                transform: `rotate(${getRotation(route.id)}deg)`,
                zIndex: index,
              }}
            >
              {/* 胶带 */}
              <div 
                className="absolute -top-1.5 z-10"
                style={{
                  left: getTapePosition(route.id),
                  transform: `translateX(-50%) rotate(${getTapeRotation(route.id)}deg)`,
                }}
              >
                <div 
                  className="w-12 h-4 rounded-sm"
                  style={{
                    backgroundColor: getTapeColor(route.id),
                    boxShadow: '0 1px 2px rgba(0, 0, 0, 0.1), inset 0 0 0 1px rgba(255, 255, 255, 0.3)',
                    backdropFilter: 'blur(2px)',
                  }}
                />
              </div>
              
              {/* 拍立得主体 - 照片和标题融合 */}
              <div className="w-20 bg-white p-1.5 pb-3 rounded-lg shadow-lg">
                {/* 照片区域 */}
                <div className="w-full aspect-square rounded-md overflow-hidden bg-gray-100 mb-1">
                  <img
                    src={route.image}
                    alt={route.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                
                {/* 标题区域（贴纸风格） */}
                <div className="text-center px-0.5">
                  <span 
                    className="text-[10px] inline-block leading-tight"
                    style={{
                      fontFamily: 'cursive',
                    }}
                  >
                    {route.name}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </button>
  );
}
