import React from 'react';
import { 
  PhoneCall, 
  CheckCircle2, 
  XCircle, 
  Clock, 
  Search, 
  Filter, 
  Sparkles,
  MoreVertical,
  ArrowUpRight
} from 'lucide-react';
import { dummyCallLogs } from '../data/dummyData';
import AIBadge from './AIBadge';
import { cn } from '../utils';

export default function CallingStats() {
  return (
    <div className="space-y-8">
      {/* Stats Overview */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: 'Total Calls', value: '1,450', icon: PhoneCall, color: 'text-blue-600', bg: 'bg-blue-50' },
          { label: 'Picked Up', value: '1,120', icon: CheckCircle2, color: 'text-emerald-600', bg: 'bg-emerald-50' },
          { label: 'Not Picked', value: '330', icon: XCircle, color: 'text-red-600', bg: 'bg-red-50' },
          { label: 'Avg Duration', value: '2m 45s', icon: Clock, color: 'text-violet-600', bg: 'bg-violet-50' },
        ].map((stat) => (
          <div key={stat.label} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <div className="flex justify-between items-start">
              <div className={cn("p-3 rounded-xl", stat.bg, stat.color)}>
                <stat.icon size={20} />
              </div>
              <div className="flex items-center gap-1 text-emerald-600 text-[10px] font-bold bg-emerald-50 px-2 py-1 rounded">
                <ArrowUpRight size={10} />
                +12%
              </div>
            </div>
            <div className="mt-4">
              <p className="text-xs font-bold text-slate-500 uppercase">{stat.label}</p>
              <p className="text-2xl font-bold text-slate-800 mt-1">{stat.value}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Filters & Search */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div className="flex items-center gap-4 w-full sm:w-auto">
          <div className="relative flex-1 sm:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input type="text" placeholder="Search by student..." className="pl-10 pr-4 py-2 bg-white border border-slate-200 rounded-lg text-sm w-full" />
          </div>
          <select className="px-4 py-2 bg-white border border-slate-200 rounded-lg text-sm font-medium text-slate-700">
            <option>All Purposes</option>
            <option>Fee Reminder</option>
            <option>Enquiry Follow-up</option>
            <option>Attendance Alert</option>
          </select>
        </div>
        <button className="w-full sm:w-auto bg-blue-600 text-white px-6 py-2 rounded-lg font-bold hover:bg-blue-700 transition-colors flex items-center justify-center gap-2">
          <Sparkles size={18} />
          Run AI Batch Calling
        </button>
      </div>

      {/* Call Logs Table */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200">
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase">Student Name</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase">Purpose</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase">Date & Time</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase">Duration</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase">Status</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase">AI Summary</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {dummyCallLogs.map((log) => (
                <tr key={log.id} className="hover:bg-slate-50 transition-colors">
                  <td className="px-6 py-4">
                    <p className="font-bold text-slate-800">{log.studentName}</p>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-xs font-medium text-slate-600 bg-slate-100 px-2 py-1 rounded">{log.purpose}</span>
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-600">{log.date}</td>
                  <td className="px-6 py-4 text-sm text-slate-600">{log.duration}</td>
                  <td className="px-6 py-4">
                    <span className={cn(
                      "px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider",
                      log.status === 'Picked' ? "bg-emerald-100 text-emerald-700" :
                      log.status === 'Not Picked' ? "bg-red-100 text-red-700" : "bg-orange-100 text-orange-700"
                    )}>
                      {log.status}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="max-w-xs">
                      <p className="text-[10px] text-slate-600 italic leading-relaxed">"{log.summary}"</p>
                      <AIBadge label="AI Transcribed" className="mt-1" />
                    </div>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button className="p-2 text-slate-400 hover:bg-slate-100 rounded-lg transition-colors">
                      <MoreVertical size={18} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
