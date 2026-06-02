export default function HistoryView() {
  const historyItems = [
    { date: '2026-06-01', completed: 8, total: 10, completion: 80 },
    { date: '2026-05-31', completed: 6, total: 8, completion: 75 },
    { date: '2026-05-30', completed: 10, total: 12, completion: 83 },
    { date: '2026-05-29', completed: 7, total: 9, completion: 78 },
    { date: '2026-05-28', completed: 9, total: 11, completion: 82 },
  ];

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-6">
        <h2 className="text-xl font-bold text-[#4a6741]">历史记录</h2>
        <p className="text-[#8faa84] text-sm mt-1">查看过往任务完成情况</p>
      </div>

      <div className="space-y-3">
        {historyItems.map((item, idx) => (
          <div
            key={item.date}
            className="bg-white rounded-2xl p-5 border border-[#e8efe6] flex items-center gap-6 transition-all duration-300 hover:shadow-md hover:scale-[1.01] cursor-pointer"
            style={{ animationDelay: `${idx * 0.08}s` }}
          >
            <div className="w-24">
              <div className="text-[#4a6741] font-semibold">{item.date}</div>
              <div className="text-[#8faa84] text-xs">{new Date(item.date).toLocaleDateString('zh-CN', { weekday: 'short' })}</div>
            </div>

            <div className="flex-1">
              <div className="flex items-center justify-between mb-2">
                <span className="text-[#8faa84] text-sm">完成度</span>
                <span className="text-[#4a6741] font-semibold">{item.completion}%</span>
              </div>
              <div className="h-2.5 bg-[#f5f7f4] rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-[#7db89a] to-[#a8d5a2] rounded-full transition-all duration-1000"
                  style={{ width: `${item.completion}%` }}
                />
              </div>
            </div>

            <div className="text-right">
              <div className="text-[#4a6741] font-semibold text-lg">{item.completed}/{item.total}</div>
              <div className="text-[#8faa84] text-xs">已完成</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
