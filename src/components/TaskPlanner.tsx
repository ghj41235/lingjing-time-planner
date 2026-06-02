import { useState, useRef, useEffect } from 'react';
import { useApp } from '../context/AppContext';

export default function TaskPlanner() {
  const { chatMessages, addChatMessage, addTask, tasks } = useApp();
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // 自动滚动到底部
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatMessages]);

  const handleSend = () => {
    if (!input.trim()) return;

    // 添加用户消息
    addChatMessage({ role: 'user', content: input });
    setInput('');
    setIsTyping(true);

    // 模拟 AI 回复
    setTimeout(() => {
      const userTasks = input.split(/[,，;；、]/).map(t => t.trim()).filter(t => t);

      // 智能分配到时间段
      const plan = { morning: [] as string[], noon: [] as string[], afternoon: [] as string[], evening: [] as string[] };
      userTasks.forEach(task => {
        const t = task.toLowerCase();
        if (t.includes('早') || t.includes('跑') || t.includes('背') || t.includes('读') || t.includes('学习')) plan.morning.push(task);
        else if (t.includes('午') || t.includes('吃') || t.includes('休')) plan.noon.push(task);
        else if (t.includes('会') || t.includes('工作') || t.includes('下午')) plan.afternoon.push(task);
        else if (t.includes('晚') || t.includes('电影') || t.includes('复盘') || t.includes('睡')) plan.evening.push(task);
        else plan.morning.push(task);
      });

      // 生成回复文本
      let reply = '已为你规划好今日任务：\n\n';
      const periodNames = { morning: '上午', noon: '中午', afternoon: '下午', evening: '晚上' };
      const periodColors = { morning: '#e8a598', noon: '#f0d78c', afternoon: '#9ec5e8', evening: '#a8d5a2' };

      (Object.keys(plan) as Array<keyof typeof plan>).forEach(period => {
        if (plan[period].length > 0) {
          reply += `${periodNames[period]}：${plan[period].join('、')}\n`;
          // 同时添加到任务列表
          plan[period].forEach(taskName => {
            addTask({
              name: taskName,
              summary: taskName.length > 6 ? taskName.slice(0, 5) + '..' : taskName,
              period,
              color: periodColors[period],
              completed: false,
            });
          });
        }
      });

      reply += '\n任务已同步到时钟分类页面。';
      addChatMessage({ role: 'ai', content: reply });
      setIsTyping(false);
    }, 1500);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="max-w-3xl mx-auto h-[calc(100vh-4rem)] flex flex-col">
      {/* 标题 */}
      <div className="mb-4">
        <h2 className="text-xl font-bold text-[#4a6741]">任务规划</h2>
        <p className="text-[#8faa84] text-sm mt-1">与 AI 对话，智能规划你的时间</p>
      </div>

      {/* 聊天区域 */}
      <div className="flex-1 bg-white rounded-2xl border border-[#e8efe6] overflow-hidden flex flex-col shadow-sm">
        {/* 消息列表 */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {chatMessages.map((msg, idx) => (
            <div
              key={msg.id}
              className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'} animate-message-in`}
              style={{ animationDelay: `${idx * 0.05}s` }}
            >
              <div
                className={`max-w-[80%] px-4 py-3 rounded-2xl transition-all duration-300 ${
                  msg.role === 'user'
                    ? 'bg-[#4a6741] text-white rounded-br-md'
                    : 'bg-[#f5f7f4] text-[#4a6741] rounded-bl-md'
                }`}
              >
                <div className="text-xs opacity-60 mb-1">
                  {msg.role === 'user' ? '我' : 'AI 助手'}
                </div>
                <div className="text-sm whitespace-pre-wrap leading-relaxed">{msg.content}</div>
                <div className="text-xs opacity-40 mt-1 text-right">
                  {msg.timestamp.toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' })}
                </div>
              </div>
            </div>
          ))}

          {/* AI 输入中 */}
          {isTyping && (
            <div className="flex justify-start animate-fade-in">
              <div className="bg-[#f5f7f4] px-4 py-3 rounded-2xl rounded-bl-md">
                <div className="flex items-center gap-1">
                  <span className="w-2 h-2 bg-[#8faa84] rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                  <span className="w-2 h-2 bg-[#8faa84] rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                  <span className="w-2 h-2 bg-[#8faa84] rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                </div>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* 输入框 */}
        <div className="p-4 border-t border-[#e8efe6]">
          <div className="flex gap-2">
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="输入今天的任务，例如：背单词、晨跑、开会、看电影..."
              className="flex-1 h-12 max-h-24 bg-[#f5f7f4] text-[#4a6741] rounded-xl px-4 py-3 border border-[#e8efe6] resize-none focus:outline-none focus:border-[#7db89a] transition-all duration-300 placeholder:text-[#8faa84]/60 text-sm"
            />
            <button
              onClick={handleSend}
              disabled={!input.trim() || isTyping}
              className="px-6 py-3 rounded-xl font-semibold text-white bg-[#4a6741] hover:bg-[#5a7a4d] disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 hover:shadow-md hover:scale-[1.02] active:scale-95 text-sm"
            >
              发送
            </button>
          </div>
        </div>
      </div>

      {/* 任务预览 */}
      {tasks.length > 0 && (
        <div className="mt-4 bg-white rounded-2xl p-4 border border-[#e8efe6] animate-slide-up">
          <div className="text-sm font-semibold text-[#4a6741] mb-3">当前任务 ({tasks.length})</div>
          <div className="flex flex-wrap gap-2">
            {tasks.slice(-8).map(task => (
              <span
                key={task.id}
                className="px-3 py-1 rounded-full text-xs transition-all duration-200 hover:scale-105"
                style={{ backgroundColor: task.color + '30', color: '#4a6741', border: `1px solid ${task.color}60` }}
              >
                {task.summary}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
