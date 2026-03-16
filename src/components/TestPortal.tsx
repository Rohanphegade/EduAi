import React from 'react';
import { 
  FileText, 
  Plus, 
  Users, 
  Clock, 
  CheckCircle2, 
  BarChart3, 
  Sparkles,
  MoreVertical,
  Play
} from 'lucide-react';
import { dummyBatches } from '../data/dummyData';
import AIBadge from './AIBadge';
import { cn } from '../utils';

export default function TestPortal() {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h3 className="text-2xl font-bold text-slate-800">Test Portal</h3>
        <button className="bg-blue-600 text-white px-6 py-2 rounded-lg font-bold hover:bg-blue-700 transition-colors flex items-center gap-2">
          <Plus size={18} />
          Create New Test
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Active Tests */}
        <div className="lg:col-span-2 space-y-6">
          {[
            { title: 'JEE Main Mock Test 4', batch: 'JEE-2024-A', date: 'Today, 10:00 AM', status: 'Live', taken: 38, total: 42 },
            { title: 'NEET Biology Unit 2', batch: 'NEET-2024-B', date: 'Yesterday', status: 'Completed', taken: 38, total: 38 },
            { title: 'Foundation Maths Quiz', batch: 'FOUNDATION-X', date: '14 Mar', status: 'Completed', taken: 15, total: 15 },
          ].map((test, i) => (
            <div key={i} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex justify-between items-start">
                <div className="flex gap-4">
                  <div className={cn("p-3 rounded-xl text-white", test.status === 'Live' ? "bg-red-500 animate-pulse" : "bg-blue-500")}>
                    <FileText size={24} />
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-slate-800">{test.title}</h4>
                    <p className="text-sm text-slate-500 font-medium">{test.batch} • {test.date}</p>
                  </div>
                </div>
                <span className={cn(
                  "px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider",
                  test.status === 'Live' ? "bg-red-100 text-red-600" : "bg-emerald-100 text-emerald-600"
                )}>
                  {test.status}
                </span>
              </div>
              
              <div className="mt-6 flex items-center justify-between">
                <div className="flex items-center gap-6">
                  <div className="flex items-center gap-2 text-slate-600 text-sm">
                    <Users size={16} />
                    <span className="font-bold">{test.taken}/{test.total} Taken</span>
                  </div>
                  <div className="flex items-center gap-2 text-slate-600 text-sm">
                    <Clock size={16} />
                    <span className="font-bold">180 Mins</span>
                  </div>
                </div>
                <div className="flex gap-2">
                  {test.status === 'Live' ? (
                    <button className="bg-red-600 text-white px-4 py-2 rounded-lg text-xs font-bold hover:bg-red-700">Stop Test</button>
                  ) : (
                    <button className="bg-blue-600 text-white px-4 py-2 rounded-lg text-xs font-bold hover:bg-blue-700">View Results</button>
                  )}
                  <button className="p-2 text-slate-400 hover:bg-slate-100 rounded-lg"><MoreVertical size={18} /></button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* AI Analysis Sidebar */}
        <div className="space-y-6">
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <div className="flex items-center gap-2 mb-6">
              <Sparkles className="text-orange-500" size={20} />
              <h3 className="text-lg font-bold text-slate-800">AI Test Analysis</h3>
            </div>
            
            <div className="space-y-4">
              <div className="p-4 bg-red-50 rounded-xl border border-red-100">
                <div className="flex items-center gap-2 text-red-700 font-bold text-xs mb-2">
                  <BarChart3 size={14} />
                  PERFORMANCE DROP
                </div>
                <p className="text-xs text-slate-700 leading-relaxed">
                  Batch average for <span className="font-bold">JEE-2024-A</span> dropped by <span className="text-red-600 font-bold text-sm">10%</span> in Mock Test 4.
                </p>
                <div className="mt-3">
                  <AIBadge label="AI Suggestion" />
                  <p className="text-[10px] text-slate-500 mt-1 font-medium">Schedule a revision class for "Complex Numbers" as 70% students failed those questions.</p>
                </div>
              </div>

              <div className="p-4 bg-emerald-50 rounded-xl border border-emerald-100">
                <div className="flex items-center gap-2 text-emerald-700 font-bold text-xs mb-2">
                  <CheckCircle2 size={14} />
                  TOP PERFORMERS
                </div>
                <div className="space-y-2">
                  {[
                    { name: 'Ananya Verma', rank: 1, score: '98%' },
                    { name: 'Rahul Sharma', rank: 2, score: '95%' },
                  ].map(p => (
                    <div key={p.rank} className="flex justify-between items-center">
                      <span className="text-[10px] font-bold text-slate-700">{p.rank}. {p.name}</span>
                      <span className="text-[10px] font-bold text-emerald-600">{p.score}</span>
                    </div>
                  ))}
                </div>
              </div>

              <button className="w-full bg-slate-900 text-white py-3 rounded-xl font-bold text-xs hover:bg-slate-800 transition-all flex items-center justify-center gap-2">
                <Play size={14} />
                Generate Detailed AI Report
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
