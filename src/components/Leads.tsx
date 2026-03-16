import React from 'react';
import { 
  Instagram, 
  Facebook, 
  MessageCircle, 
  PhoneCall, 
  MoreVertical,
  Search,
  Filter,
  ArrowRight,
  Sparkles
} from 'lucide-react';
import { dummyLeads } from '../data/dummyData';
import AIBadge from './AIBadge';
import { cn } from '../utils';

const sourceIcons = {
  Instagram: <Instagram size={16} className="text-pink-600" />,
  Facebook: <Facebook size={16} className="text-blue-600" />,
  WhatsApp: <MessageCircle size={16} className="text-emerald-600" />,
  Direct: <ArrowRight size={16} className="text-slate-600" />,
};

const statusColors = {
  'New': 'bg-blue-100 text-blue-700',
  'Contacted': 'bg-indigo-100 text-indigo-700',
  'Interested': 'bg-emerald-100 text-emerald-700',
  'Admission Done': 'bg-violet-100 text-violet-700',
  'Lost': 'bg-slate-100 text-slate-700',
};

const scoreColors = {
  'Hot': 'text-orange-600 bg-orange-50 border-orange-100',
  'Warm': 'text-blue-600 bg-blue-50 border-blue-100',
  'Cold': 'text-slate-600 bg-slate-50 border-slate-100',
};

export default function Leads() {
  return (
    <div className="space-y-6">
      {/* Header Actions */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div className="flex items-center gap-4 w-full sm:w-auto">
          <div className="relative flex-1 sm:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
            <input 
              type="text" 
              placeholder="Search leads..." 
              className="pl-9 pr-4 py-2 bg-white border border-slate-200/60 rounded-lg text-sm w-full focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all shadow-sm"
            />
          </div>
          <button className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200/60 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50 shadow-sm transition-all">
            <Filter size={16} />
            Filter
          </button>
        </div>
        <button className="w-full sm:w-auto bg-blue-600 text-white px-5 py-2 rounded-lg font-medium hover:bg-blue-700 transition-colors flex items-center justify-center gap-2 shadow-sm shadow-blue-600/20">
          <Sparkles size={16} />
          AI Lead Scraper
        </button>
      </div>

      {/* Pipeline Overview */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
        {['New', 'Contacted', 'Interested', 'Admission Done', 'Lost'].map((status) => (
          <div key={status} className="bg-white p-5 rounded-2xl border border-slate-200/60 shadow-sm">
            <p className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider">{status}</p>
            <p className="text-2xl font-semibold text-slate-800 mt-2 tracking-tight">
              {dummyLeads.filter(l => l.status === status).length}
            </p>
          </div>
        ))}
      </div>

      {/* Leads Table */}
      <div className="bg-white rounded-2xl border border-slate-200/60 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50/50 border-b border-slate-200/60">
                <th className="px-6 py-4 text-[11px] font-semibold text-slate-500 uppercase tracking-wider">Lead Name</th>
                <th className="px-6 py-4 text-[11px] font-semibold text-slate-500 uppercase tracking-wider">Source</th>
                <th className="px-6 py-4 text-[11px] font-semibold text-slate-500 uppercase tracking-wider">Status</th>
                <th className="px-6 py-4 text-[11px] font-semibold text-slate-500 uppercase tracking-wider">AI Score</th>
                <th className="px-6 py-4 text-[11px] font-semibold text-slate-500 uppercase tracking-wider">AI Suggestion</th>
                <th className="px-6 py-4 text-[11px] font-semibold text-slate-500 uppercase tracking-wider text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100/80">
              {dummyLeads.map((lead) => (
                <tr key={lead.id} className="hover:bg-slate-50/50 transition-colors">
                  <td className="px-6 py-4">
                    <div>
                      <p className="font-medium text-slate-800">{lead.name}</p>
                      <p className="text-xs text-slate-500 mt-0.5">{lead.mobile}</p>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      {sourceIcons[lead.source]}
                      <span className="text-sm font-medium text-slate-600">{lead.source}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={cn("px-2.5 py-1 rounded-full text-[11px] font-semibold tracking-wide", statusColors[lead.status])}>
                      {lead.status}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className={cn("inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border text-[11px] font-semibold tracking-wide", scoreColors[lead.score])}>
                      <Sparkles size={12} />
                      {lead.score}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="max-w-xs">
                      <p className="text-xs text-slate-600 italic">"{lead.nextAction}"</p>
                      <AIBadge label="AI Suggested" className="mt-1.5" />
                    </div>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors group relative">
                        <PhoneCall size={18} />
                        <span className="absolute bottom-full right-0 mb-2 hidden group-hover:block bg-slate-800 text-white text-[10px] px-2 py-1 rounded whitespace-nowrap">
                          AI Calling Agent
                        </span>
                      </button>
                      <button className="p-2 text-slate-400 hover:bg-slate-100 rounded-lg transition-colors">
                        <MoreVertical size={18} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Stats Footer */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-6">
        {[
          { label: 'Total Called', value: '1,450' },
          { label: 'Picked Up', value: '1,120' },
          { label: 'Not Picked', value: '330' },
          { label: 'Avg Duration', value: '2m 45s' },
        ].map((stat) => (
          <div key={stat.label} className="bg-white p-5 rounded-2xl border border-slate-200/60 text-center shadow-sm">
            <p className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider">{stat.label}</p>
            <p className="text-2xl font-semibold text-slate-800 mt-1 tracking-tight">{stat.value}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
