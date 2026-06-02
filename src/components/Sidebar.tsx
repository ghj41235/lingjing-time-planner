import Logo from './Logo';

type ModuleType = 'planner' | 'clock' | 'history' | 'settings';

interface SidebarProps {
  activeModule: ModuleType;
  onModuleChange: (module: ModuleType) => void;
}

const modules: { id: ModuleType; label: string }[] = [
  { id: 'planner', label: '任务规划' },
  { id: 'clock', label: '时钟分类' },
  { id: 'history', label: '历史记录' },
  { id: 'settings', label: '个人设置' },
];

export default function Sidebar({ activeModule, onModuleChange }: SidebarProps) {
  return (
    <aside className="h-screen w-52 bg-[#4a6741] flex flex-col flex-shrink-0">
      <nav className="flex-1 py-8 px-3 space-y-1">
        {modules.map((module) => (
          <button
            key={module.id}
            onClick={() => onModuleChange(module.id)}
            className={`w-full text-left px-4 py-3 rounded-xl transition-all duration-300 text-sm font-medium
              transform hover:translate-x-1 ${
              activeModule === module.id
                ? 'bg-white/20 text-white shadow-lg'
                : 'text-white/60 hover:bg-white/10 hover:text-white'
            }`}
          >
            {module.label}
          </button>
        ))}
      </nav>

      <div className="p-5 border-t border-white/10">
        <div className="flex items-center gap-3">
          <Logo className="w-10 h-10" />
          <div>
            <div className="text-white font-bold text-sm">灵境</div>
            <div className="text-white/40 text-xs">LingJing</div>
          </div>
        </div>
      </div>
    </aside>
  );
}
