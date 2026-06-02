import { useState } from 'react';

export default function SettingsView() {
  const [nickname, setNickname] = useState('罗小黑');
  const [notifications, setNotifications] = useState({ task: true, summary: false });

  return (
    <div className="max-w-2xl mx-auto">
      <div className="mb-6">
        <h2 className="text-xl font-bold text-[#4a6741]">个人设置</h2>
        <p className="text-[#8faa84] text-sm mt-1">自定义您的使用偏好</p>
      </div>

      <div className="space-y-4">
        <div className="bg-white rounded-2xl p-6 border border-[#e8efe6] transition-all duration-300 hover:shadow-sm">
          <h3 className="text-[#4a6741] font-semibold mb-4">用户信息</h3>
          <div className="space-y-3">
            <div>
              <label className="block text-[#8faa84] text-sm mb-2">昵称</label>
              <input
                type="text"
                value={nickname}
                onChange={(e) => setNickname(e.target.value)}
                className="w-full bg-[#f5f7f4] text-[#4a6741] rounded-xl px-4 py-3 border border-[#e8efe6] focus:outline-none focus:border-[#7db89a] transition-all duration-300"
              />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-6 border border-[#e8efe6] transition-all duration-300 hover:shadow-sm">
          <h3 className="text-[#4a6741] font-semibold mb-4">时间段设置</h3>
          <div className="grid grid-cols-2 gap-4">
            {[
              { label: '上午开始', defaultValue: '06:00' },
              { label: '上午结束', defaultValue: '12:00' },
              { label: '下午开始', defaultValue: '14:00' },
              { label: '下午结束', defaultValue: '18:00' },
            ].map((field) => (
              <div key={field.label}>
                <label className="block text-[#8faa84] text-sm mb-2">{field.label}</label>
                <input
                  type="time"
                  defaultValue={field.defaultValue}
                  className="w-full bg-[#f5f7f4] text-[#4a6741] rounded-xl px-4 py-3 border border-[#e8efe6] focus:outline-none focus:border-[#7db89a] transition-all duration-300"
                />
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-2xl p-6 border border-[#e8efe6] transition-all duration-300 hover:shadow-sm">
          <h3 className="text-[#4a6741] font-semibold mb-4">提醒设置</h3>
          <div className="space-y-4">
            {[
              { key: 'task' as const, label: '任务开始前提醒' },
              { key: 'summary' as const, label: '每日总结提醒' },
            ].map((item) => (
              <label key={item.key} className="flex items-center justify-between cursor-pointer group">
                <span className="text-[#8faa84] text-sm group-hover:text-[#4a6741] transition-colors">{item.label}</span>
                <button
                  onClick={() => setNotifications(prev => ({ ...prev, [item.key]: !prev[item.key] }))}
                  className={`w-12 h-7 rounded-full relative transition-all duration-300 ${
                    notifications[item.key] ? 'bg-[#7db89a]' : 'bg-[#e8efe6]'
                  }`}
                >
                  <div
                    className={`w-5 h-5 bg-white rounded-full absolute top-1 shadow-sm transition-all duration-300 ${
                      notifications[item.key] ? 'left-6' : 'left-1'
                    }`}
                  />
                </button>
              </label>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
