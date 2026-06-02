import { useState } from 'react';
import { AppProvider } from './context/AppContext';
import Sidebar from './components/Sidebar';
import TaskPlanner from './components/TaskPlanner';
import ClockView from './components/ClockView';
import HistoryView from './components/HistoryView';
import SettingsView from './components/SettingsView';

type ModuleType = 'planner' | 'clock' | 'history' | 'settings';

function AppContent() {
  const [activeModule, setActiveModule] = useState<ModuleType>('clock');

  return (
    <div className="min-h-screen bg-[#f5f7f4] text-[#2d3b28] flex">
      <Sidebar activeModule={activeModule} onModuleChange={setActiveModule} />
      <main className="flex-1 p-6 overflow-auto">
        <div className="animate-fade-in">
          {activeModule === 'planner' && <TaskPlanner />}
          {activeModule === 'clock' && <ClockView />}
          {activeModule === 'history' && <HistoryView />}
          {activeModule === 'settings' && <SettingsView />}
        </div>
      </main>
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}
