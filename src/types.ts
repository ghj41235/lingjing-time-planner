export interface Task {
  id: string;
  name: string;
  summary: string;
  period: 'morning' | 'noon' | 'afternoon' | 'evening';
  color: string;
  completed: boolean;
  startTime?: string;
  endTime?: string;
}

export interface DividerLine {
  id: string;
  angle: number;      // 0-360
  label: string;
  color: string;
}

export interface ClockSector {
  id: string;
  startAngle: number;
  endAngle: number;
  startTime: string;
  endTime: string;
  label: string;
  color: string;
  taskIds: string[];
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'ai';
  content: string;
  timestamp: Date;
}

export interface DayPlan {
  date: string;
  tasks: Task[];
  sectors: ClockSector[];
  dividers: DividerLine[];
}
