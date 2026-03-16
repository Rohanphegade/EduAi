import React from 'react';
import { 
  LayoutDashboard, 
  Users, 
  MessageSquare, 
  UserPlus, 
  Layers, 
  CreditCard, 
  CheckSquare, 
  BarChart3, 
  FileText, 
  Settings, 
  PhoneCall,
  Zap
} from 'lucide-react';
import { cn } from '../utils';

interface SidebarProps {
  activeView: string;
  setActiveView: (view: string) => void;
}

const menuItems = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'leads', label: 'Leads', icon: MessageSquare },
  { id: 'enquiries', label: 'Enquiries', icon: FileText },
  { id: 'admissions', label: 'Admissions', icon: UserPlus },
  { id: 'batches', label: 'Batches', icon: Layers },
  { id: 'fees', label: 'Fees', icon: CreditCard },
  { id: 'attendance', label: 'Attendance', icon: CheckSquare },
  { id: 'progress', label: 'Progress Reports', icon: BarChart3 },
  { id: 'tests', label: 'Test Portal', icon: FileText },
  { id: 'history', label: 'Student History', icon: Users },
  { id: 'automation', label: 'AI Automation', icon: Zap },
  { id: 'calls', label: 'Calling Stats', icon: PhoneCall },
];

export default function Sidebar({ activeView, setActiveView }: SidebarProps) {
  return (
    <aside className="w-64 bg-[#0B0F19] text-slate-300 h-screen fixed left-0 top-0 flex flex-col border-r border-slate-800/50">
      <div className="p-6 flex items-center gap-3">
        <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg flex items-center justify-center shadow-lg shadow-blue-500/20">
          <Zap className="text-white fill-white" size={18} />
        </div>
        <h1 className="text-lg font-semibold text-white tracking-tight">EduAI CRM</h1>
      </div>
      
      <nav className="flex-1 px-3 py-4 space-y-0.5 overflow-y-auto">
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveView(item.id)}
            className={cn(
              "w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200 text-sm",
              activeView === item.id 
                ? "bg-blue-500/10 text-blue-400 font-medium" 
                : "hover:bg-white/5 hover:text-slate-100"
            )}
          >
            <item.icon size={18} className={activeView === item.id ? "text-blue-400" : "text-slate-400"} />
            <span>{item.label}</span>
          </button>
        ))}
      </nav>
      
      <div className="p-4 border-t border-slate-800/50">
        <div className="flex items-center gap-3 px-3 py-2.5 text-slate-400 hover:bg-white/5 hover:text-slate-100 rounded-lg transition-all cursor-pointer text-sm">
          <Settings size={18} />
          <span>Settings</span>
        </div>
      </div>
    </aside>
  );
}
