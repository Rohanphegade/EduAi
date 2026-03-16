import React from 'react';
import { 
  CreditCard, 
  Search, 
  Filter, 
  PhoneCall, 
  MessageSquare, 
  Download,
  AlertCircle,
  Sparkles,
  CheckCircle2
} from 'lucide-react';
import { dummyStudents } from '../data/dummyData';
import AIBadge from './AIBadge';
import { cn } from '../utils';

const statusColors = {
  'Collected': 'bg-emerald-100 text-emerald-700',
  'Pending': 'bg-orange-100 text-orange-700',
  'Overdue': 'bg-red-100 text-red-700',
};

export default function Fees() {
  return (
    <div className="space-y-6">
      {/* Fee Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        {[
          { label: 'Total Collected', value: '₹12.8L', color: 'text-emerald-600', bg: 'bg-emerald-50' },
          { label: 'Total Pending', value: '₹4.2L', color: 'text-orange-600', bg: 'bg-orange-50' },
          { label: 'Total Overdue', value: '₹1.5L', color: 'text-red-600', bg: 'bg-red-50' },
        ].map((stat) => (
          <div key={stat.label} className={cn("p-6 rounded-2xl border border-slate-200 shadow-sm", stat.bg)}>
            <p className="text-xs font-bold text-slate-500 uppercase">{stat.label}</p>
            <p className={cn("text-2xl font-bold mt-1", stat.color)}>{stat.value}</p>
          </div>
        ))}
      </div>

      {/* Actions Bar */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div className="flex items-center gap-4 w-full sm:w-auto">
          <div className="relative flex-1 sm:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input 
              type="text" 
              placeholder="Search by student name..." 
              className="pl-10 pr-4 py-2 bg-white border border-slate-200 rounded-lg text-sm w-full focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <button className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50">
            <Filter size={18} />
            Filter
          </button>
        </div>
        <div className="flex gap-2 w-full sm:w-auto">
          <button className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-4 py-2 bg-orange-600 text-white rounded-lg text-sm font-bold hover:bg-orange-700">
            <Sparkles size={16} />
            AI Bulk Reminder
          </button>
          <button className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-lg text-sm font-bold text-slate-700 hover:bg-slate-50">
            <Download size={16} />
            Export Report
          </button>
        </div>
      </div>

      {/* Fees Table */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200">
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase">Student</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase">Course</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase">Status</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase">Pending Amount</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase">AI Call Log</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {dummyStudents.map((student) => (
                <tr key={student.id} className="hover:bg-slate-50 transition-colors">
                  <td className="px-6 py-4">
                    <div>
                      <p className="font-bold text-slate-800">{student.name}</p>
                      <p className="text-xs text-slate-500 mt-0.5">{student.admissionNo}</p>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-sm font-medium text-slate-600">{student.course}</span>
                  </td>
                  <td className="px-6 py-4">
                    <span className={cn("px-2.5 py-1 rounded-full text-xs font-bold", statusColors[student.feeStatus])}>
                      {student.feeStatus}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <p className="text-sm font-bold text-slate-800">₹{student.pendingAmount.toLocaleString()}</p>
                  </td>
                  <td className="px-6 py-4">
                    {student.feeStatus !== 'Collected' ? (
                      <div className="max-w-xs">
                        <p className="text-[10px] text-slate-500 italic">"Parent said will pay by Friday"</p>
                        <div className="flex items-center gap-1 mt-1">
                          <AIBadge label="AI Call Summary" />
                          <span className="text-[10px] text-slate-400">12 Mar</span>
                        </div>
                      </div>
                    ) : (
                      <div className="flex items-center gap-1 text-emerald-600 font-bold text-[10px]">
                        <CheckCircle2 size={12} />
                        PAID IN FULL
                      </div>
                    )}
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      {student.feeStatus !== 'Collected' && (
                        <>
                          <button className="p-2 text-orange-600 hover:bg-orange-50 rounded-lg transition-colors group relative">
                            <PhoneCall size={18} />
                            <span className="absolute bottom-full right-0 mb-2 hidden group-hover:block bg-slate-800 text-white text-[10px] px-2 py-1 rounded whitespace-nowrap">
                              AI Calling Agent
                            </span>
                          </button>
                          <button className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors group relative">
                            <MessageSquare size={18} />
                            <span className="absolute bottom-full right-0 mb-2 hidden group-hover:block bg-slate-800 text-white text-[10px] px-2 py-1 rounded whitespace-nowrap">
                              WhatsApp Reminder
                            </span>
                          </button>
                        </>
                      )}
                      <button className="p-2 text-slate-400 hover:bg-slate-100 rounded-lg transition-colors">
                        <Download size={18} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* AI Automation Info */}
      <div className="bg-slate-900 text-white p-6 rounded-2xl flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-full bg-orange-500/20 flex items-center justify-center">
            <AlertCircle className="text-orange-500" size={24} />
          </div>
          <div>
            <h4 className="font-bold">AI Fee Escalation Active</h4>
            <p className="text-sm text-slate-400">Students with 3+ reminders are automatically escalated to the Director.</p>
          </div>
        </div>
        <button className="w-full md:w-auto bg-white text-slate-900 px-6 py-2 rounded-lg font-bold hover:bg-slate-100 transition-colors">
          View Escalation List
        </button>
      </div>
    </div>
  );
}
