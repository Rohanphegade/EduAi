import React from 'react';
import { 
  Zap, 
  MessageSquare, 
  PhoneCall, 
  UserPlus, 
  CheckSquare, 
  FileText, 
  Sparkles,
  ToggleLeft,
  ToggleRight
} from 'lucide-react';
import { dummyAutomations } from '../data/dummyData';
import AIBadge from './AIBadge';
import { cn } from '../utils';

export default function AutomationCenter() {
  return (
    <div className="space-y-8">
      <div className="bg-slate-900 text-white p-8 rounded-2xl flex flex-col md:flex-row items-center justify-between gap-8">
        <div className="flex items-center gap-6">
          <div className="w-16 h-16 rounded-2xl bg-orange-500 flex items-center justify-center shadow-lg shadow-orange-500/20">
            <Zap size={32} className="fill-white" />
          </div>
          <div>
            <h3 className="text-2xl font-bold">AI Automation Center</h3>
            <p className="text-slate-400 font-medium">Manage all automated triggers and AI agent actions.</p>
          </div>
        </div>
        <div className="flex gap-4">
          <div className="text-center px-6 py-2 bg-slate-800 rounded-xl border border-slate-700">
            <p className="text-[10px] font-bold text-slate-500 uppercase">Total Fired</p>
            <p className="text-xl font-bold">1,245</p>
          </div>
          <div className="text-center px-6 py-2 bg-slate-800 rounded-xl border border-slate-700">
            <p className="text-[10px] font-bold text-slate-500 uppercase">Success Rate</p>
            <p className="text-xl font-bold text-emerald-400">99.2%</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {dummyAutomations.map((auto) => (
          <div key={auto.id} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex justify-between items-start mb-6">
              <div className="p-3 bg-blue-50 rounded-xl text-blue-600">
                {auto.action.includes('WhatsApp') ? <MessageSquare size={24} /> : 
                 auto.action.includes('Call') ? <PhoneCall size={24} /> : <Zap size={24} />}
              </div>
              <button className={cn(
                "transition-colors",
                auto.status === 'Active' ? "text-emerald-500" : "text-slate-300"
              )}>
                {auto.status === 'Active' ? <ToggleRight size={32} /> : <ToggleLeft size={32} />}
              </button>
            </div>
            
            <h4 className="text-lg font-bold text-slate-800 mb-1">{auto.name}</h4>
            <div className="flex items-center gap-2 mb-4">
              <AIBadge label="Automated" />
              <span className={cn(
                "text-[10px] font-bold uppercase",
                auto.status === 'Active' ? "text-emerald-600" : "text-slate-400"
              )}>
                {auto.status}
              </span>
            </div>

            <div className="space-y-3 pt-4 border-t border-slate-100">
              <div className="flex justify-between text-xs">
                <span className="text-slate-500 font-medium">Trigger</span>
                <span className="text-slate-800 font-bold">{auto.trigger}</span>
              </div>
              <div className="flex justify-between text-xs">
                <span className="text-slate-500 font-medium">Action</span>
                <span className="text-blue-600 font-bold">{auto.action}</span>
              </div>
              <div className="flex justify-between text-xs">
                <span className="text-slate-500 font-medium">Times Fired</span>
                <span className="text-slate-800 font-bold">{auto.timesFired}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
