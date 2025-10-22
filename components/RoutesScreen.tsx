import { useState } from 'react';
import { RouteCard } from './RouteCard';
import { RouteDetail } from './RouteDetail';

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

interface RoutesScreenProps {
  onDetailViewChange?: (showBottomNav: boolean) => void;
  selectedGym?: string;
  onGymClick?: () => void;
  onSelectGym?: (gymName: string) => void;
}

export function RoutesScreen({
  onDetailViewChange,
  onSelectGym
}: RoutesScreenProps) {
  const [selectedDay, setSelectedDay] = useState<DayRecord | null>(null);

  // 模拟数据
  const mockData: DayRecord[] = [
    {
      date: '2025-10-22',
      displayDate: '10/22',
      count: 3,
      description: '今日完成3条线路',
      routes: [
        { id: '1', name: '蓝色V4线路', image: 'https://images.unsplash.com/photo-1675448057076-4fb80b43c5d6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxib3VsZGVyaW5nJTIwY2xpbWJpbmclMjB3YWxsfGVufDF8fHx8MTc2MTEyMjMxM3ww&ixlib=rb-4.1.0&q=80&w=1080' },
        { id: '2', name: '红色V5线路', image: 'https://images.unsplash.com/photo-1698867273224-a162132406f0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyb2NrJTIwY2xpbWJpbmclMjBob2xkc3xlbnwxfHx8fDE3NjExMjIzMTR8MA&ixlib=rb-4.1.0&q=80&w=1080' },
        { id: '3', name: '黄色V3线路', image: 'https://images.unsplash.com/photo-1734445559611-7514ce580303?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjbGltYmluZyUyMHJvdXRlJTIwcHJvYmxlbXxlbnwxfHx8fDE3NjExMjIzMTR8MA&ixlib=rb-4.1.0&q=80&w=1080' },
      ],
    },
    {
      date: '2025-10-20',
      displayDate: '10/20',
      count: 2,
      description: '今日完成2条线路',
      routes: [
        { id: '4', name: '绿色V6线路', image: 'https://images.unsplash.com/photo-1605287829284-eecbc7dfda17?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxib3VsZGVyaW5nJTIwcHJvYmxlbSUyMHJvdXRlfGVufDF8fHx8MTc2MTEyMjMxNXww&ixlib=rb-4.1.0&q=80&w=1080' },
        { id: '5', name: '紫色V4线路', image: 'https://images.unsplash.com/photo-1730659071194-4c833ac5da4e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjbGltYmluZyUyMHdhbGwlMjBjb2xvcmZ1bHxlbnwxfHx8fDE3NjExMjIzMTV8MA&ixlib=rb-4.1.0&q=80&w=1080' },
      ],
    },
    {
      date: '2025-10-18',
      displayDate: '10/18',
      count: 4,
      description: '今日完成4条线路',
      routes: [
        { id: '7', name: '粉色V3线路', image: 'https://images.unsplash.com/photo-1545231160-e7ef23d9301f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjbGltYmluZyUyMHdhbGwlMjBwaW5rfGVufDF8fHx8MTc2MTEzNjExOXww&ixlib=rb-4.1.0&q=80&w=1080' },
        { id: '8', name: '白色V5线路', image: 'https://images.unsplash.com/photo-1615068099705-464b0f5104e5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRvb3IlMjBib3VsZGVyaW5nJTIwd2hpdGV8ZW58MXx8fHwxNzYxMTM2MTE5fDA&ixlib=rb-4.1.0&q=80&w=1080' },
        { id: '9', name: '彩色V7线路', image: 'https://images.unsplash.com/photo-1730659071194-4c833ac5da4e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjbGltYmluZyUyMGd5bSUyMGNvbG9yZnVsfGVufDF8fHx8MTc2MTEzNjEyMHww&ixlib=rb-4.1.0&q=80&w=1080' },
        { id: '10', name: '灰色V4线路', image: 'https://images.unsplash.com/photo-1697650326793-887149160c76?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxib3VsZGVyaW5nJTIwcm91dGUlMjBncmF5fGVufDF8fHx8MTc2MTEzNjEyMHww&ixlib=rb-4.1.0&q=80&w=1080' },
      ],
    },
    {
      date: '2025-10-15',
      displayDate: '10/15',
      count: 5,
      description: '今日完成5条线路',
      routes: [
        { id: '11', name: '蓝色V2线路', image: 'https://images.unsplash.com/photo-1517524285303-d6fc683dddf8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjbGltYmluZyUyMHdhbGwlMjBibHVlJTIwaG9sZHN8ZW58MXx8fHwxNzYxMTM2MTE3fDA&ixlib=rb-4.1.0&q=80&w=1080' },
        { id: '12', name: '橙色V4线路', image: 'https://images.unsplash.com/photo-1744842091515-23fe08699f81?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyb2NrJTIwY2xpbWJpbmclMjBvcmFuZ2V8ZW58MXx8fHwxNzYxMTM1ODc5fDA&ixlib=rb-4.1.0&q=80&w=1080' },
        { id: '13', name: '绿色V3线路', image: 'https://images.unsplash.com/photo-1639390925066-e0ed75fe1aba?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRvb3IlMjBjbGltYmluZyUyMGdyZWVufGVufDF8fHx8MTc2MTEzNjExOHww&ixlib=rb-4.1.0&q=80&w=1080' },
        { id: '14', name: '黑色V6线路', image: 'https://images.unsplash.com/photo-1679810125053-aef27326011f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRvb3IlMjBjbGltYmluZyUyMGJsYWNrfGVufDF8fHx8MTc2MTEzNjEyMXww&ixlib=rb-4.1.0&q=80&w=1080' },
        { id: '15', name: '紫色V5线路', image: 'https://images.unsplash.com/photo-1646449702858-f7fe6f8ec1b7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxib3VsZGVyaW5nJTIwcHVycGxlJTIwaG9sZHN8ZW58MXx8fHwxNzYxMTM2MTIwfDA&ixlib=rb-4.1.0&q=80&w=1080' },
      ],
    },
    {
      date: '2025-09-06',
      displayDate: '09/06',
      count: 1,
      description: '今日完成1条线路',
      routes: [
        { id: '6', name: '橙色V5线路', image: 'https://images.unsplash.com/photo-1675448057076-4fb80b43c5d6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRvb3IlMjBjbGltYmluZyUyMGd5bXxlbnwxfHx8fDE3NjExMjIzMTR8MA&ixlib=rb-4.1.0&q=80&w=1080' },
      ],
    },
    {
      date: '2025-09-03',
      displayDate: '09/03',
      count: 2,
      description: '今日完成2条线路',
      routes: [
        { id: '16', name: '黄色V4线路', image: 'https://images.unsplash.com/photo-1716137408444-87a832511b54?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjbGltYmluZyUyMGd5bSUyMHllbGxvd3xlbnwxfHx8fDE3NjExMzYxMTh8MA&ixlib=rb-4.1.0&q=80&w=1080' },
        { id: '17', name: '混合V6线路', image: 'https://images.unsplash.com/photo-1678386198445-61e3fcd077d3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjbGltYmluZyUyMHdhbGwlMjBtdWx0aWNvbG9yfGVufDF8fHx8MTc2MTEzNjEyMXww&ixlib=rb-4.1.0&q=80&w=1080' },
      ],
    },
  ];

  const handleSelectGym = (gymName: string) => {
    onSelectGym?.(gymName);
  };

  const handleDayClick = (day: DayRecord) => {
    setSelectedDay(day);
    onDetailViewChange?.(false); // 隐藏底部导航栏
  };

  const handleDetailOpen = (initialDate: string) => {
    const day = mockData.find(d => d.date === initialDate);
    if (day) {
      handleDayClick(day);
    }
  };

  const handleBack = () => {
    setSelectedDay(null);
    onDetailViewChange?.(true); // 显示底部导航栏
  };

  if (selectedDay) {
    return <RouteDetail allDays={mockData} initialDate={selectedDay.date} onBack={handleBack} />;
  }

  return (
    <div
        className="h-full flex flex-col bg-[#f5f5f7]"
        style={{
          backgroundImage: 'radial-gradient(circle, #d1d1d6 1px, transparent 1px)',
          backgroundSize: '20px 20px',
        }}
      >
      {/* 可滚动内容区 */}
      <div className="flex-1 overflow-y-auto">
        <div className="px-6 pb-24">

          {/* 历史记录区域 */}
          <div className="space-y-6 px-[0px] py-[5px] p-[0px] m-[0px]">
            {(() => {
              // 按月份分组数据
              const groupedByMonth = mockData.reduce((acc, day) => {
                const month = day.date.substring(0, 7); // 获取 YYYY-MM
                if (!acc[month]) {
                  acc[month] = [];
                }
                acc[month].push(day);
                return acc;
              }, {} as Record<string, DayRecord[]>);

              // 获取月份中文名
              const getMonthName = (monthStr: string) => {
                const monthNum = parseInt(monthStr.split('-')[1]);
                const monthNames = ['一月', '二月', '三月', '四月', '五月', '六月', '七月', '八月', '九月', '十月', '十一月', '十二月'];
                return monthNames[monthNum - 1];
              };

              // 按月份倒序排列
              const sortedMonths = Object.keys(groupedByMonth).sort().reverse();

              // 浅色背景颜色池
              const pastelColors = [
                'rgba(173, 216, 230, 0.35)', // 浅蓝
                'rgba(255, 182, 193, 0.35)', // 浅粉
                'rgba(255, 253, 208, 0.4)',  // 浅黄
                'rgba(144, 238, 144, 0.35)', // 浅绿
                'rgba(221, 160, 221, 0.35)', // 浅紫
                'rgba(255, 218, 185, 0.4)',  // 浅橙
                'rgba(189, 252, 201, 0.35)', // 浅薄荷
                'rgba(255, 218, 224, 0.35)', // 浅桃
              ];

              let colorIndex = 0;

              return sortedMonths.map((month) => (
                <div key={month} className="space-y-6">
                  <h2 className="text-[rgb(0,0,0)] text-[28px] font-bold font-[Agbalumo]">
                    {getMonthName(month)}
                  </h2>
                  {groupedByMonth[month].map((day) => {
                    const bgColor = pastelColors[colorIndex % pastelColors.length];
                    colorIndex++;
                    return (
                      <RouteCard
                        key={day.date}
                        day={day}
                        onClick={() => handleDayClick(day)}
                        backgroundColor={bgColor}
                      />
                    );
                  })}
                </div>
              ));
            })()}
          </div>
        </div>
      </div>
    </div>
  );
}
