import React from 'react';
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  AreaChart,
  Area
} from 'recharts';
import { 
  BarChart3, 
  TrendingUp, 
  TrendingDown, 
  Sparkles, 
  MessageSquare, 
  Download,
  Search
} from 'lucide-react';
import { dummyStudents } from '../data/dummyData';
import AIBadge from './AIBadge';

export default function ProgressReports() {
  const selectedStudent = dummyStudents[0];

  return (
    <div className="space-y-8">
      {/* Student Selector */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-4 w-full md:w-auto">
          <div className="relative flex-1 md:w-80">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input 
              type="text" 
              placeholder="Search student for report..." 
              className="pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm w-full focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>
        <div className="flex gap-3 w-full md:w-auto">
          <button className="flex-1 md:flex-none flex items-center justify-center gap-2 px-6 py-2.5 bg-emerald-600 text-white rounded-xl text-sm font-bold hover:bg-emerald-700">
            <MessageSquare size={18} />
            Share via WhatsApp
          </button>
          <button className="flex-1 md:flex-none flex items-center justify-center gap-2 px-6 py-2.5 bg-white border border-slate-200 rounded-xl text-sm font-bold text-slate-700 hover:bg-slate-50">
            <Download size={18} />
            Download PDF
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Progress Card */}
        <div className="lg:col-span-2 space-y-8">
          <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm">
            <div className="flex justify-between items-start mb-8">
              <div>
                <h3 className="text-2xl font-bold text-slate-800">{selectedStudent.name}</h3>
                <p className="text-slate-500 font-medium">{selectedStudent.course} • {selectedStudent.admissionNo}</p>
              </div>
              <div className="text-right">
                <p className="text-xs font-bold text-slate-400 uppercase">Overall Performance</p>
                <p className="text-3xl font-bold text-blue-600">{selectedStudent.performanceScore}%</p>
              </div>
            </div>

            <div className="h-80 w-full">
              <p className="text-sm font-bold text-slate-700 mb-4">Performance Trend</p>
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={selectedStudent.performanceHistory}>
                  <defs>
                    <linearGradient id="colorScore" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.1}/>
                      <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748b' }} />
                  <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748b' }} domain={[0, 100]} />
                  <Tooltip 
                    contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                  />
                  <Area type="monotone" dataKey="score" stroke="#3b82f6" strokeWidth={3} fillOpacity={1} fill="url(#colorScore)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
              <h4 className="text-sm font-bold text-slate-700 mb-4">Subject-wise Analysis</h4>
              <div className="space-y-4">
                {[
                  { subject: 'Physics', score: 68, trend: 'down' },
                  { subject: 'Chemistry', score: 82, trend: 'up' },
                  { subject: 'Mathematics', score: 75, trend: 'up' },
                ].map((sub) => (
                  <div key={sub.subject} className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-medium text-slate-600">{sub.subject}</span>
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-bold text-slate-800">{sub.score}%</span>
                        {sub.trend === 'up' ? <TrendingUp size={14} className="text-emerald-500" /> : <TrendingDown size={14} className="text-red-500" />}
                      </div>
                    </div>
                    <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
                      <div className="h-full bg-blue-500 rounded-full" style={{ width: `${sub.score}%` }}></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
              <h4 className="text-sm font-bold text-slate-700 mb-4">Attendance vs Marks</h4>
              <div className="flex items-center justify-center h-32">
                <div className="text-center">
                  <p className="text-3xl font-bold text-slate-800">High</p>
                  <p className="text-xs text-slate-500 font-medium mt-1">Correlation Detected</p>
                  <AIBadge label="AI Insight" className="mt-2" />
                </div>
              </div>
              <p className="text-xs text-slate-500 text-center mt-4">Students with &gt;85% attendance score 20% higher on average.</p>
            </div>
          </div>
        </div>

        {/* AI Insights Sidebar */}
        <div className="space-y-6">
          <div className="bg-slate-900 text-white p-6 rounded-2xl shadow-xl">
            <div className="flex items-center gap-2 mb-6">
              <Sparkles className="text-orange-400" size={20} />
              <h3 className="text-lg font-bold">AI Academic Insights</h3>
            </div>
            
            <div className="space-y-6">
              <div className="p-4 bg-slate-800 rounded-xl border border-slate-700">
                <p className="text-sm font-bold text-orange-400 mb-2">Weakness Detected</p>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Rahul is weak in <span className="text-white font-bold">Physics (Optics)</span>. His scores have dropped 15% in the last 2 tests.
                </p>
                <button className="mt-3 w-full bg-orange-600 text-white py-2 rounded-lg text-[10px] font-bold hover:bg-orange-700 transition-colors">
                  SUGGEST EXTRA CLASS
                </button>
              </div>

              <div className="p-4 bg-slate-800 rounded-xl border border-slate-700">
                <p className="text-sm font-bold text-blue-400 mb-2">Strength Identified</p>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Exceptional performance in <span className="text-white font-bold">Organic Chemistry</span>. Ranks in Top 5% of the batch.
                </p>
              </div>

              <div className="p-4 bg-slate-800 rounded-xl border border-slate-700">
                <p className="text-sm font-bold text-emerald-400 mb-2">Automation Status</p>
                <div className="flex items-center justify-between">
                  <span className="text-[10px] text-slate-400">Monthly Report Auto-Send</span>
                  <span className="text-[10px] font-bold text-emerald-400">ACTIVE</span>
                </div>
                <p className="text-[10px] text-slate-500 mt-1">Next send: 01 Apr 2024</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
