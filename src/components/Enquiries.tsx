import React from 'react';
import { 
  Send, 
  User, 
  Phone, 
  BookOpen, 
  Globe, 
  Sparkles,
  Clock,
  CheckCircle2
} from 'lucide-react';
import AIBadge from './AIBadge';

export default function Enquiries() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      {/* Enquiry Form */}
      <div className="lg:col-span-2 bg-white p-8 rounded-2xl border border-slate-200 shadow-sm">
        <h3 className="text-xl font-bold text-slate-800 mb-6">New Enquiry Form</h3>
        <form className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-700">Student Name</label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                <input type="text" placeholder="Enter full name" className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 transition-all" />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-700">Mobile Number</label>
              <div className="relative">
                <Phone className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                <input type="tel" placeholder="+91 XXXXX XXXXX" className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 transition-all" />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-700">Course Interested In</label>
              <div className="relative">
                <BookOpen className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                <select className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 transition-all appearance-none">
                  <option>Select Course</option>
                  <option>JEE Main</option>
                  <option>JEE Advanced</option>
                  <option>NEET</option>
                  <option>Foundation</option>
                </select>
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-700">Lead Source</label>
              <div className="relative">
                <Globe className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                <select className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 transition-all appearance-none">
                  <option>Select Source</option>
                  <option>Instagram</option>
                  <option>Facebook</option>
                  <option>WhatsApp</option>
                  <option>Direct Walk-in</option>
                </select>
              </div>
            </div>
          </div>
          
          <div className="pt-4">
            <button type="button" className="w-full bg-blue-600 text-white py-3 rounded-xl font-bold hover:bg-blue-700 transition-all flex items-center justify-center gap-2 shadow-lg shadow-blue-200">
              <Send size={18} />
              Submit Enquiry & Trigger AI
            </button>
          </div>
        </form>
      </div>

      {/* AI Automation Panel */}
      <div className="space-y-6">
        <div className="bg-[#1e293b] text-white p-6 rounded-2xl shadow-xl">
          <div className="flex items-center gap-2 mb-6">
            <Sparkles className="text-orange-400" size={20} />
            <h3 className="text-lg font-bold">AI Automation Panel</h3>
          </div>
          
          <div className="space-y-6">
            <div className="flex gap-4 items-start">
              <div className="w-8 h-8 rounded-full bg-emerald-500/20 flex items-center justify-center flex-shrink-0">
                <CheckCircle2 className="text-emerald-400" size={16} />
              </div>
              <div>
                <p className="text-sm font-bold">Instant Response</p>
                <p className="text-xs text-slate-400 mt-1">AI will send WhatsApp + SMS instantly on submission.</p>
              </div>
            </div>
            
            <div className="flex gap-4 items-start">
              <div className="w-8 h-8 rounded-full bg-blue-500/20 flex items-center justify-center flex-shrink-0">
                <Clock className="text-blue-400" size={16} />
              </div>
              <div>
                <p className="text-sm font-bold">Follow-up Scheduled</p>
                <p className="text-xs text-slate-400 mt-1">Auto follow-up call scheduled in 2 hours by AI Agent.</p>
              </div>
            </div>

            <div className="p-4 bg-slate-800 rounded-xl border border-slate-700">
              <div className="flex justify-between items-center mb-2">
                <span className="text-xs font-bold text-slate-400 uppercase">AI Lead Score</span>
                <AIBadge label="Predictive" />
              </div>
              <div className="flex items-center gap-2">
                <div className="h-2 flex-1 bg-slate-700 rounded-full overflow-hidden">
                  <div className="h-full bg-orange-500 w-[75%]"></div>
                </div>
                <span className="text-sm font-bold text-orange-400">75% (Hot)</span>
              </div>
            </div>

            <div className="p-4 bg-slate-800 rounded-xl border border-slate-700">
              <p className="text-xs font-bold text-slate-400 uppercase mb-2">AI Counsellor Suggestion</p>
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center text-xs font-bold">MS</div>
                <div>
                  <p className="text-sm font-bold">Meera Sharma</p>
                  <p className="text-[10px] text-slate-400">Expert in JEE Admissions</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
