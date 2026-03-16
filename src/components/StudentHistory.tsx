import React from 'react';
import { 
  Search, 
  Calendar, 
  CreditCard, 
  CheckSquare, 
  FileText, 
  PhoneCall, 
  Download,
  Sparkles,
  ArrowRight
} from 'lucide-react';
import { dummyStudents } from '../data/dummyData';
import AIBadge from './AIBadge';
import { cn } from '../utils';

export default function StudentHistory() {
  const student = dummyStudents[0];

  return (
    <div className="space-y-8">
      {/* Search & Profile Header */}
      <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div className="flex items-center gap-6">
            <div className="w-20 h-20 bg-blue-100 text-blue-600 rounded-2xl flex items-center justify-center text-2xl font-bold">
              {student.name.split(' ').map(n => n[0]).join('')}
            </div>
            <div>
              <h3 className="text-2xl font-bold text-slate-800">{student.name}</h3>
              <p className="text-slate-500 font-medium">{student.course} • Batch {student.batchId}</p>
              <div className="flex gap-2 mt-2">
                <span className="px-2 py-0.5 bg-blue-50 text-blue-600 text-[10px] font-bold rounded border border-blue-100">ADMITTED</span>
                <span className="px-2 py-0.5 bg-emerald-50 text-emerald-600 text-[10px] font-bold rounded border border-emerald-100">ACTIVE</span>
              </div>
            </div>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
            <div className="relative flex-1 sm:w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
              <input type="text" placeholder="Switch student..." className="pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm w-full" />
            </div>
            <button className="bg-slate-900 text-white px-6 py-2.5 rounded-xl font-bold text-sm hover:bg-slate-800 flex items-center justify-center gap-2">
              <Download size={18} />
              Export Full History (PDF)
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Timeline */}
        <div className="lg:col-span-2 bg-white p-8 rounded-2xl border border-slate-200 shadow-sm">
          <h4 className="text-lg font-bold text-slate-800 mb-8">Student Timeline</h4>
          <div className="relative space-y-8 before:absolute before:inset-0 before:ml-5 before:-translate-x-px before:h-full before:w-0.5 before:bg-slate-100">
            {student.timeline.map((item, i) => (
              <div key={i} className="relative flex items-start gap-6">
                <div className={cn(
                  "absolute left-0 w-10 h-10 rounded-full border-4 border-white flex items-center justify-center text-white shadow-sm z-10",
                  item.type === 'admission' ? "bg-blue-500" :
                  item.type === 'fee' ? "bg-emerald-500" :
                  item.type === 'test' ? "bg-violet-500" :
                  item.type === 'call' ? "bg-orange-500" : "bg-slate-500"
                )}>
                  {item.type === 'admission' && <Calendar size={16} />}
                  {item.type === 'fee' && <CreditCard size={16} />}
                  {item.type === 'test' && <FileText size={16} />}
                  {item.type === 'call' && <PhoneCall size={16} />}
                  {item.type === 'attendance' && <CheckSquare size={16} />}
                </div>
                <div className="pl-14 flex-1">
                  <div className="flex justify-between items-center">
                    <p className="font-bold text-slate-800">{item.event}</p>
                    <span className="text-xs text-slate-400 font-medium">{item.date}</span>
                  </div>
                  {item.type === 'call' && (
                    <div className="mt-2 p-3 bg-slate-50 rounded-xl border border-slate-100">
                      <p className="text-xs text-slate-600 italic">"Parent said will pay by Friday. Reminded about JEE mock test next week."</p>
                      <div className="flex items-center gap-2 mt-2">
                        <AIBadge label="AI Call Summary" />
                        <span className="text-[10px] text-slate-400">Duration: 2m 15s</span>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* AI Summary Card */}
        <div className="space-y-6">
          <div className="bg-blue-600 text-white p-8 rounded-2xl shadow-xl shadow-blue-200 relative overflow-hidden">
            <div className="absolute top-0 right-0 p-4 opacity-10">
              <Sparkles size={120} />
            </div>
            <div className="relative z-10">
              <div className="flex items-center gap-2 mb-6">
                <Sparkles size={20} className="text-blue-200" />
                <h4 className="text-lg font-bold">AI Student Summary</h4>
              </div>
              <p className="text-sm leading-relaxed text-blue-50">
                This student has <span className="font-bold text-white">78% attendance</span>, <span className="font-bold text-white">2 pending fees</span>, and is <span className="font-bold text-white">improving in Maths</span>.
              </p>
              <div className="mt-8 space-y-4">
                <div className="flex justify-between items-center text-xs">
                  <span className="opacity-70">Academic Risk</span>
                  <span className="font-bold">LOW</span>
                </div>
                <div className="h-1.5 bg-blue-400/30 rounded-full overflow-hidden">
                  <div className="h-full bg-white w-[25%]"></div>
                </div>
                <div className="flex justify-between items-center text-xs">
                  <span className="opacity-70">Engagement Score</span>
                  <span className="font-bold">HIGH</span>
                </div>
                <div className="h-1.5 bg-blue-400/30 rounded-full overflow-hidden">
                  <div className="h-full bg-white w-[85%]"></div>
                </div>
              </div>
              <button className="mt-8 w-full bg-white text-blue-600 py-3 rounded-xl font-bold text-sm hover:bg-blue-50 transition-all flex items-center justify-center gap-2">
                Generate Full AI Insight
                <ArrowRight size={16} />
              </button>
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <h4 className="text-sm font-bold text-slate-800 mb-4">Quick Stats</h4>
            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 bg-slate-50 rounded-xl border border-slate-100">
                <p className="text-[10px] font-bold text-slate-500 uppercase">Avg Marks</p>
                <p className="text-lg font-bold text-slate-800">72%</p>
              </div>
              <div className="p-4 bg-slate-50 rounded-xl border border-slate-100">
                <p className="text-[10px] font-bold text-slate-500 uppercase">Rank</p>
                <p className="text-lg font-bold text-slate-800">#12</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
