import { createContext, useContext, useState, useCallback, type ReactNode } from 'react';
import { Task, ClockSector, DividerLine, ChatMessage } from '../types';

const periodColors = {
  morning: '#e8a598',
  noon: '#f0d78c',
  afternoon: '#9ec5e8',
  evening: '#a8d5a2',
};

interface AppContextType {
  tasks: Task[];
  sectors: ClockSector[];
  dividers: DividerLine[];
  chatMessages: ChatMessage[];
  activePeriod: 'all' | 'morning' | 'noon' | 'afternoon' | 'evening';
  selectedDate: Date;
  addTask: (task: Omit<Task, 'id'>) => void;
  deleteTask: (id: string) => void;
  toggleTask: (id: string) => void;
  moveTaskToSector: (taskId: string, sectorId: string) => void;
  removeTaskFromSector: (taskId: string, sectorId: string) => void;
  addDivider: (divider: Omit<DividerLine, 'id'>) => void;
  deleteDivider: (id: string) => void;
  addChatMessage: (msg: Omit<ChatMessage, 'id' | 'timestamp'>) => void;
  setActivePeriod: (period: 'all' | 'morning' | 'noon' | 'afternoon' | 'evening') => void;
  setSelectedDate: (date: Date) => void;
  generateId: () => string;
}

const defaultSectors: ClockSector[] = [
  { id: 'morning', startAngle: 60, endAngle: 180, startTime: '06:00', endTime: '12:00', label: '上午', color: periodColors.morning, taskIds: [] },
  { id: 'noon', startAngle: 180, endAngle: 240, startTime: '12:00', endTime: '14:00', label: '中午', color: periodColors.noon, taskIds: [] },
  { id: 'afternoon', startAngle: 240, endAngle: 330, startTime: '14:00', endTime: '18:00', label: '下午', color: periodColors.afternoon, taskIds: [] },
  { id: 'evening', startAngle: 330, endAngle: 60, startTime: '18:00', endTime: '24:00', label: '晚上', color: periodColors.evening, taskIds: [] },
];

const demoTasks: Task[] = [
  { id: '1', name: '背单词50个', summary: '背单词', period: 'morning', color: periodColors.morning, completed: false },
  { id: '2', name: '晨跑5公里', summary: '晨跑', period: 'morning', color: periodColors.morning, completed: true },
  { id: '3', name: '写项目代码', summary: '写代码', period: 'morning', color: periodColors.morning, completed: false },
  { id: '4', name: '午餐休息', summary: '午餐', period: 'noon', color: periodColors.noon, completed: false },
  { id: '5', name: '午休30分钟', summary: '午休', period: 'noon', color: periodColors.noon, completed: false },
  { id: '6', name: '开会讨论需求', summary: '开会', period: 'afternoon', color: periodColors.afternoon, completed: false },
  { id: '7', name: '阅读技术文档', summary: '阅读', period: 'afternoon', color: periodColors.afternoon, completed: true },
  { id: '8', name: '晚餐', summary: '晚餐', period: 'evening', color: periodColors.evening, completed: false },
  { id: '9', name: '看电影放松', summary: '看电影', period: 'evening', color: periodColors.evening, completed: false },
  { id: '10', name: '复盘今日计划', summary: '复盘', period: 'evening', color: periodColors.evening, completed: false },
];

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [tasks, setTasks] = useState<Task[]>(demoTasks);
  const [sectors, setSectors] = useState<ClockSector[]>(defaultSectors);
  const [dividers, setDividers] = useState<DividerLine[]>([]);
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([
    { id: 'welcome', role: 'ai', content: '你好！我是你的时间规划助手。请告诉我今天的任务，我来帮你分配到最佳时间段。', timestamp: new Date() },
  ]);
  const [activePeriod, setActivePeriod] = useState<'all' | 'morning' | 'noon' | 'afternoon' | 'evening'>('all');
  const [selectedDate, setSelectedDate] = useState(new Date());

  const generateId = () => `_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;

  const addTask = useCallback((task: Omit<Task, 'id'>) => {
    const newTask = { ...task, id: generateId() };
    setTasks(prev => [...prev, newTask]);
  }, []);

  const deleteTask = useCallback((id: string) => {
    setTasks(prev => prev.filter(t => t.id !== id));
    setSectors(prev => prev.map(s => ({ ...s, taskIds: s.taskIds.filter(tid => tid !== id) })));
  }, []);

  const toggleTask = useCallback((id: string) => {
    setTasks(prev => prev.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  }, []);

  const moveTaskToSector = useCallback((taskId: string, sectorId: string) => {
    setSectors(prev => prev.map(s => {
      if (s.id === sectorId) {
        if (s.taskIds.includes(taskId)) return s;
        return { ...s, taskIds: [...s.taskIds, taskId] };
      }
      return { ...s, taskIds: s.taskIds.filter(id => id !== taskId) };
    }));
  }, []);

  const removeTaskFromSector = useCallback((taskId: string, sectorId: string) => {
    setSectors(prev => prev.map(s => s.id === sectorId ? { ...s, taskIds: s.taskIds.filter(id => id !== taskId) } : s));
  }, []);

  const addDivider = useCallback((divider: Omit<DividerLine, 'id'>) => {
    setDividers(prev => [...prev, { ...divider, id: generateId() }]);
  }, []);

  const deleteDivider = useCallback((id: string) => {
    setDividers(prev => prev.filter(d => d.id !== id));
  }, []);

  const addChatMessage = useCallback((msg: Omit<ChatMessage, 'id' | 'timestamp'>) => {
    setChatMessages(prev => [...prev, { ...msg, id: generateId(), timestamp: new Date() }]);
  }, []);

  return (
    <AppContext.Provider value={{
      tasks, sectors, dividers, chatMessages, activePeriod, selectedDate,
      addTask, deleteTask, toggleTask, moveTaskToSector, removeTaskFromSector,
      addDivider, deleteDivider, addChatMessage, setActivePeriod, setSelectedDate, generateId,
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}
