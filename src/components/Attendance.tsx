import React from 'react';
import { 
  CheckSquare, 
  Calendar, 
  Users, 
  Search, 
  Sparkles,
  AlertTriangle,
  MessageSquare,
  PhoneCall
} from 'lucide-react';
import { dummyStudents, dummyBatches } from '../data/dummyData';
import AIBadge from './AIBadge';
import { cn } from '../utils';

export default function Attendance() {
  return (
    <div className="space-y-6">
      {/* Attendance Header */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <div className="lg:col-span-3 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-blue-500 rounded-xl text-white">
              <Calendar size={24} />
            </div>
            <div>
              <h3 className="text-lg font-bold text-slate-800">Mark Attendance</h3>
              <p className="text-sm text-slate-500">Select batch to mark today's attendance</p>
            </div>
          </div>
          <div className="flex gap-3 w-full sm:w-auto">
            <select className="flex-1 sm:w-48 px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm font-medium">
              <option>Select Batch</option>
              {dummyBatches.map(b => <option key={b.id}>{b.name}</option>)}
            </select>
            <button className="bg-blue-600 text-white px-6 py-2 rounded-lg font-bold hover:bg-blue-700 transition-colors">
              Go
            </button>
          </div>
        </div>
        
        <div className="bg-orange-600 text-white p-6 rounded-2xl shadow-lg shadow-orange-200 flex flex-col justify-between">
          <div className="flex justify-between items-start">
            <p className="text-xs font-bold uppercase opacity-80">AI Automation</p>
            <Sparkles size={16} />
          </div>
          <p className="text-sm font-bold mt-4">Auto-alert parents of absent students instantly.</p>
          <div className="mt-2 flex items-center gap-2">
            <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse"></div>
            <span className="text-[10px] font-bold">SYSTEM ACTIVE</span>
          </div>
        </div>
      </div>

      {/* Attendance List */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-slate-100 flex justify-between items-center">
          <h3 className="text-lg font-bold text-slate-800">JEE-2024-A (Morning)</h3>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 text-xs font-bold text-slate-500">
              <Users size={14} />
              42 Students
            </div>
            <button className="text-blue-600 text-sm font-bold hover:underline">Mark All Present</button>
          </div>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200">
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase">Student</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase">Attendance %</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase">Status</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase">AI Automation</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {dummyStudents.map((student) => {
                const isLow = student.attendancePercent < 75;
                const isCritical = student.attendancePercent < 60;

                return (
                  <tr key={student.id} className="hover:bg-slate-50 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-xs font-bold text-slate-600">
                          {student.name.split(' ').map(n => n[0]).join('')}
                        </div>
                        <div>
                          <p className="font-bold text-slate-800">{student.name}</p>
                          <p className="text-[10px] text-slate-500">{student.admissionNo}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-24 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                          <div 
                            className={cn(
                              "h-full rounded-full",
                              isCritical ? "bg-red-500" : isLow ? "bg-orange-500" : "bg-emerald-500"
                            )}
                            style={{ width: `${student.attendancePercent}%` }}
                          ></div>
                        </div>
                        <span className={cn(
                          "text-xs font-bold",
                          isCritical ? "text-red-600" : isLow ? "text-orange-600" : "text-emerald-600"
                        )}>
                          {student.attendancePercent}%
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <button className="w-8 h-8 rounded-lg bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold text-xs hover:bg-emerald-200 transition-colors">P</button>
                        <button className="w-8 h-8 rounded-lg bg-red-100 text-red-700 flex items-center justify-center font-bold text-xs hover:bg-red-200 transition-colors">A</button>
                        <button className="w-8 h-8 rounded-lg bg-slate-100 text-slate-700 flex items-center justify-center font-bold text-xs hover:bg-slate-200 transition-colors">L</button>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      {isLow ? (
                        <div className="space-y-1">
                          <div className="flex items-center gap-1.5 text-orange-600 font-bold text-[10px]">
                            <AlertTriangle size={12} />
                            LOW ATTENDANCE WARNING
                          </div>
                          <AIBadge label="Auto-Call Scheduled" />
                        </div>
                      ) : (
                        <div className="text-[10px] text-slate-400 font-medium italic">No automation pending</div>
                      )}
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <button className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors group relative">
                          <MessageSquare size={18} />
                          <span className="absolute bottom-full right-0 mb-2 hidden group-hover:block bg-slate-800 text-white text-[10px] px-2 py-1 rounded whitespace-nowrap">
                            Notify Parent
                          </span>
                        </button>
                        <button className="p-2 text-orange-600 hover:bg-orange-50 rounded-lg transition-colors group relative">
                          <PhoneCall size={18} />
                          <span className="absolute bottom-full right-0 mb-2 hidden group-hover:block bg-slate-800 text-white text-[10px] px-2 py-1 rounded whitespace-nowrap">
                            AI Call Parent
                          </span>
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
