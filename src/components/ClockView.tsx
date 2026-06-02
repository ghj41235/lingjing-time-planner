import { useState, useRef, useCallback, useEffect } from 'react';
import { useApp } from '../context/AppContext';

const periodConfig = {
  morning: { label: '上午', color: '#e8a598', timeRange: '06:00 - 12:00', startAngle: 60, endAngle: 180 },
  noon: { label: '中午', color: '#f0d78c', timeRange: '12:00 - 14:00', startAngle: 180, endAngle: 240 },
  afternoon: { label: '下午', color: '#9ec5e8', timeRange: '14:00 - 18:00', startAngle: 240, endAngle: 330 },
  evening: { label: '晚上', color: '#a8d5a2', timeRange: '18:00 - 24:00', startAngle: 330, endAngle: 60 },
};

const dividerTemplates = [
  { id: 'd1', angle: 60, label: '06:00' },
  { id: 'd2', angle: 180, label: '12:00' },
  { id: 'd3', angle: 240, label: '14:00' },
  { id: 'd4', angle: 330, label: '18:00' },
  { id: 'd5', angle: 90, label: '自定义' },
  { id: 'd6', angle: 270, label: '自定义' },
];

export default function ClockView() {
  const { tasks, sectors, dividers, activePeriod, setActivePeriod, moveTaskToSector, removeTaskFromSector, addDivider, deleteTask } = useApp();
  const svgRef = useRef<SVGSVGElement>(null);
  const [dragOverSector, setDragOverSector] = useState<string | null>(null);
  const [showCalendar, setShowCalendar] = useState(false);
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [calendarMonth, setCalendarMonth] = useState(new Date().getMonth());
  const [calendarYear, setCalendarYear] = useState(new Date().getFullYear());
  const [isAnimating, setIsAnimating] = useState(false);

  const centerX = 250;
  const centerY = 250;
  const radius = 140;
  const lineExtension = 100;

  const toRad = (deg: number) => (deg - 90) * Math.PI / 180;

  // 动画：切换时间段
  const handlePeriodChange = (period: 'all' | 'morning' | 'noon' | 'afternoon' | 'evening') => {
    setIsAnimating(true);
    setActivePeriod(period);
    setTimeout(() => setIsAnimating(false), 400);
  };

  // 创建扇形路径
  const createSectorPath = (startAngle: number, endAngle: number, r: number) => {
    const start = toRad(startAngle);
    const end = toRad(endAngle);
    let sweep = endAngle - startAngle;
    if (sweep <= 0) sweep += 360;
    const largeArc = sweep > 180 ? 1 : 0;
    const x1 = centerX + r * Math.cos(start);
    const y1 = centerY + r * Math.sin(start);
    const x2 = centerX + r * Math.cos(end);
    const y2 = centerY + r * Math.sin(end);
    return `M ${centerX} ${centerY} L ${x1} ${y1} A ${r} ${r} 0 ${largeArc} 1 ${x2} ${y2} Z`;
  };

  // 渲染分划线
  const renderDividers = () => {
    return dividers.map((divider, i) => {
      const rad = toRad(divider.angle);
      const innerR = 0;
      const outerR = radius + lineExtension;
      return (
        <g key={divider.id} className="transition-all duration-500">
          <line
            x1={centerX + innerR * Math.cos(rad)}
            y1={centerY + innerR * Math.sin(rad)}
            x2={centerX + outerR * Math.cos(rad)}
            y2={centerY + outerR * Math.sin(rad)}
            stroke="#4a6741"
            strokeWidth="2"
            strokeLinecap="round"
            opacity="0.35"
            className="animate-draw-line"
            style={{ animationDelay: `${i * 0.1}s` }}
          />
          <circle
            cx={centerX + outerR * Math.cos(rad)}
            cy={centerY + outerR * Math.sin(rad)}
            r="4"
            fill="#4a6741"
            opacity="0.5"
          />
        </g>
      );
    });
  };

  // 渲染时间段扇区
  const renderSectors = () => {
    return sectors.map((sector) => {
      if (activePeriod !== 'all' && sector.id !== activePeriod) {
        return null;
      }
      const config = periodConfig[sector.id as keyof typeof periodConfig];
      const path = createSectorPath(config.startAngle, config.endAngle, radius);
      const isHighlighted = dragOverSector === sector.id;

      return (
        <g key={sector.id} className="transition-all duration-500">
          <path
            d={path}
            fill={config.color}
            opacity={isHighlighted ? '0.5' : '0.25'}
            stroke={isHighlighted ? config.color : 'none'}
            strokeWidth={isHighlighted ? '3' : '0'}
            className="transition-all duration-300 cursor-pointer"
            onDragOver={(e) => {
              e.preventDefault();
              setDragOverSector(sector.id);
            }}
            onDragLeave={() => setDragOverSector(null)}
            onDrop={(e) => {
              e.preventDefault();
              const taskId = e.dataTransfer.getData('taskId');
              if (taskId) moveTaskToSector(taskId, sector.id);
              setDragOverSector(null);
            }}
            style={{
              filter: isAnimating ? 'brightness(1.1)' : 'none',
              transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
            }}
          />
        </g>
      );
    });
  };

  // 渲染扇区内的任务
  const renderSectorTasks = () => {
    const elements: JSX.Element[] = [];
    sectors.forEach((sector) => {
      if (activePeriod !== 'all' && sector.id !== activePeriod) return;
      const config = periodConfig[sector.id as keyof typeof periodConfig];
      const midAngle = (config.startAngle + (config.endAngle > config.startAngle ? config.endAngle : config.endAngle + 360)) / 2;

      sector.taskIds.forEach((taskId, idx) => {
        const task = tasks.find(t => t.id === taskId);
        if (!task) return;
        const taskRadius = 50 + idx * 22;
        const rad = toRad(midAngle);
        const tx = centerX + taskRadius * Math.cos(rad);
        const ty = centerY + taskRadius * Math.sin(rad);

        elements.push(
          <g key={taskId} className="transition-all duration-300 hover:scale-110" style={{ transformOrigin: `${tx}px ${ty}px`, cursor: 'pointer' }}>
            <rect
              x={tx - 28}
              y={ty - 10}
              width="56"
              height="20"
              rx="10"
              fill={task.color}
              opacity="0.9"
              onClick={() => removeTaskFromSector(taskId, sector.id)}
            />
            <text
              x={tx}
              y={ty}
              textAnchor="middle"
              dominantBaseline="central"
              fill="#2d3b28"
              fontSize="9"
              fontWeight="600"
              className="pointer-events-none"
            >
              {task.summary.length > 5 ? task.summary.slice(0, 4) + '..' : task.summary}
            </text>
          </g>
        );
      });
    });
    return elements;
  };

  // 日历
  const calendarDays = (() => {
    const firstDay = new Date(calendarYear, calendarMonth, 1).getDay();
    const daysInMonth = new Date(calendarYear, calendarMonth + 1, 0).getDate();
    const days: (number | null)[] = [];
    for (let i = 0; i < firstDay; i++) days.push(null);
    for (let i = 1; i <= daysInMonth; i++) days.push(i);
    return days;
  })();

  const weekDays = ['日', '一', '二', '三', '四', '五', '六'];
  const monthNames = ['一月', '二月', '三月', '四月', '五月', '六月', '七月', '八月', '九月', '十月', '十一月', '十二月'];

  return (
    <div className="max-w-6xl mx-auto">
      {/* 标题 + 日历 */}
      <div className="mb-6 flex items-center gap-4">
        <h2 className="text-xl font-bold text-[#4a6741]">时钟分类</h2>
        <div className="relative">
          <button
            onClick={() => setShowCalendar(!showCalendar)}
            className="flex items-center gap-2 px-4 py-2 bg-white rounded-xl border border-[#c5d4be] text-[#4a6741] text-sm hover:border-[#7db89a] transition-all duration-300 hover:shadow-md"
          >
            <span>{selectedDate.getFullYear()}年{selectedDate.getMonth() + 1}月{selectedDate.getDate()}日</span>
            <span className={`transition-transform duration-300 ${showCalendar ? 'rotate-180' : ''}`}>▼</span>
          </button>
          {showCalendar && (
            <div className="absolute top-full left-0 mt-2 bg-white rounded-2xl shadow-xl border border-[#c5d4be] p-4 z-50 w-72 animate-fade-in">
              <div className="flex items-center justify-between mb-3">
                <button onClick={() => { if (calendarMonth === 0) { setCalendarMonth(11); setCalendarYear(calendarYear - 1); } else setCalendarMonth(calendarMonth - 1); }} className="text-[#8faa84] hover:text-[#4a6741] px-2 transition-colors">◀</button>
                <span className="font-semibold text-[#4a6741]">{calendarYear}年 {monthNames[calendarMonth]}</span>
                <button onClick={() => { if (calendarMonth === 11) { setCalendarMonth(0); setCalendarYear(calendarYear + 1); } else setCalendarMonth(calendarMonth + 1); }} className="text-[#8faa84] hover:text-[#4a6741] px-2 transition-colors">▶</button>
              </div>
              <div className="grid grid-cols-7 gap-1 text-center">
                {weekDays.map(d => <div key={d} className="text-xs text-[#8faa84] py-1">{d}</div>)}
                {calendarDays.map((day, i) => (
                  <button key={i} onClick={() => { if (day) { setSelectedDate(new Date(calendarYear, calendarMonth, day)); setShowCalendar(false); } }} disabled={!day}
                    className={`py-1.5 rounded-lg text-sm transition-all duration-200 ${day === selectedDate.getDate() && calendarMonth === selectedDate.getMonth() && calendarYear === selectedDate.getFullYear() ? 'bg-[#4a6741] text-white scale-110' : day ? 'text-[#4a6741] hover:bg-[#e8efe6]' : ''}`}>
                    {day || ''}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="flex gap-6 items-start">
        {/* 时钟 */}
        <div className="flex-1 flex justify-center">
          <div className="bg-white rounded-3xl p-6 shadow-sm border border-[#e8efe6] transition-all duration-500 hover:shadow-lg">
            <svg width="500" height="500" viewBox="0 0 500 500" className="select-none" ref={svgRef}>
              {/* 表盘 */}
              <circle cx={centerX} cy={centerY} r={radius} fill="#fafcfa" stroke="#e8efe6" strokeWidth="2" />

              {/* 扇区 */}
              {renderSectors()}

              {/* 分划线 */}
              {renderDividers()}

              {/* 中心点 */}
              <circle cx={centerX} cy={centerY} r="5" fill="#4a6741" className="transition-all duration-300" />
              <circle cx={centerX} cy={centerY} r="2" fill="white" />

              {/* 扇区内的任务 */}
              {renderSectorTasks()}
            </svg>
          </div>
        </div>

        {/* 右侧栏 */}
        <div className="w-64 space-y-4">
          {/* 时间段切换 */}
          <div className="bg-white rounded-2xl p-4 border border-[#e8efe6]">
            <div className="text-sm font-semibold text-[#4a6741] mb-3">时间段</div>
            <div className="flex flex-wrap gap-2">
              {(['all', 'morning', 'noon', 'afternoon', 'evening'] as const).map((p) => {
                const isActive = activePeriod === p;
                const color = p === 'all' ? '#4a6741' : periodConfig[p as keyof typeof periodConfig]?.color || '#4a6741';
                return (
                  <button
                    key={p}
                    onClick={() => handlePeriodChange(p)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all duration-300 transform ${
                      isActive
                        ? 'text-white shadow-md scale-105'
                        : 'bg-[#f5f7f4] text-[#4a6741] hover:scale-105'
                    }`}
                    style={{ backgroundColor: isActive ? color : undefined }}
                  >
                    {p === 'all' ? '全部' : periodConfig[p as keyof typeof periodConfig]?.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* 任务列表 */}
          <div className="bg-white rounded-2xl p-4 border border-[#e8efe6] max-h-64 overflow-y-auto">
            <div className="text-sm font-semibold text-[#4a6741] mb-3">任务</div>
            <div className="space-y-2">
              {tasks.filter(t => activePeriod === 'all' || t.period === activePeriod).map(task => (
                <div
                  key={task.id}
                  draggable
                  onDragStart={(e) => {
                    e.dataTransfer.setData('taskId', task.id);
                    e.dataTransfer.effectAllowed = 'move';
                  }}
                  className="flex items-center gap-2 px-3 py-2 rounded-lg bg-[#f5f7f4] cursor-move transition-all duration-200 hover:shadow-sm hover:scale-[1.02] group"
                >
                  <div className="w-2 h-2 rounded-full flex-shrink-0" style={{ backgroundColor: task.color }} />
                  <span className="text-xs text-[#4a6741] flex-1 truncate">{task.summary}</span>
                  <button
                    onClick={() => deleteTask(task.id)}
                    className="opacity-0 group-hover:opacity-100 text-[#8faa84] hover:text-[#e8a598] transition-all duration-200 text-xs"
                  >
                    ×
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* 分划线 */}
          <div className="bg-white rounded-2xl p-4 border border-[#e8efe6]">
            <div className="text-sm font-semibold text-[#4a6741] mb-3">分划线</div>
            <div className="space-y-2">
              {dividerTemplates.map((d) => (
                <div
                  key={d.id}
                  draggable
                  onDragStart={(e) => {
                    e.dataTransfer.setData('dividerAngle', String(d.angle));
                    e.dataTransfer.setData('dividerLabel', d.label);
                    e.dataTransfer.effectAllowed = 'move';
                  }}
                  className="flex items-center gap-2 px-3 py-2 rounded-lg bg-[#f5f7f4] cursor-move transition-all duration-200 hover:shadow-sm hover:scale-[1.02]"
                >
                  <div className="w-6 h-0.5 bg-[#4a6741] rounded-full" />
                  <span className="text-xs text-[#4a6741]">{d.label}</span>
                </div>
              ))}
            </div>
            {/* 拖放区域 */}
            <div
              className="mt-3 p-3 rounded-xl border-2 border-dashed border-[#c5d4be] text-center transition-all duration-300 hover:border-[#7db89a] hover:bg-[#f5f7f4]"
              onDragOver={(e) => e.preventDefault()}
              onDrop={(e) => {
                e.preventDefault();
                const angle = parseInt(e.dataTransfer.getData('dividerAngle'));
                const label = e.dataTransfer.getData('dividerLabel');
                if (!isNaN(angle)) {
                  addDivider({ angle, label, color: '#4a6741' });
                }
              }}
            >
              <span className="text-xs text-[#8faa84]">拖拽分划线到表盘</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
