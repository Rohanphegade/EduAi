import React from 'react';
import { 
  Upload, 
  UserCheck, 
  CreditCard, 
  Calendar,
  Sparkles,
  FileText,
  Smartphone
} from 'lucide-react';
import AIBadge from './AIBadge';

export default function Admissions() {
  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm">
        <div className="flex justify-between items-center mb-8">
          <h3 className="text-2xl font-bold text-slate-800">Student Admission</h3>
          <div className="text-right">
            <p className="text-xs font-bold text-slate-400 uppercase">Admission No (Auto)</p>
            <p className="text-lg font-bold text-blue-600">EDU-2024-045</p>
          </div>
        </div>

        <form className="space-y-8">
          {/* Personal Info */}
          <div className="space-y-4">
            <h4 className="text-sm font-bold text-slate-400 uppercase tracking-wider">Personal Information</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <input type="text" placeholder="Full Name" className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500" />
              <input type="tel" placeholder="Mobile Number" className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500" />
              <input type="email" placeholder="Email Address" className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500" />
              <input type="date" className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500" />
            </div>
          </div>

          {/* Academic Info */}
          <div className="space-y-4">
            <h4 className="text-sm font-bold text-slate-400 uppercase tracking-wider">Academic Selection</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <select className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500">
                <option>Select Course</option>
                <option>JEE Main</option>
                <option>NEET</option>
              </select>
              <select className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500">
                <option>Select Batch</option>
                <option>JEE-2024-A (Morning)</option>
                <option>NEET-2024-B (Evening)</option>
              </select>
            </div>
          </div>

          {/* Document Upload */}
          <div className="space-y-4">
            <h4 className="text-sm font-bold text-slate-400 uppercase tracking-wider">Document Upload</h4>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {['ID Proof', 'Previous Marksheet', 'Passport Photo'].map((doc) => (
                <div key={doc} className="border-2 border-dashed border-slate-200 rounded-xl p-4 text-center hover:border-blue-400 transition-colors cursor-pointer group">
                  <Upload className="mx-auto text-slate-400 group-hover:text-blue-500 mb-2" size={20} />
                  <p className="text-xs font-bold text-slate-600">{doc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* AI Automation Summary */}
          <div className="bg-blue-50 p-6 rounded-2xl border border-blue-100 space-y-4">
            <div className="flex items-center gap-2">
              <Sparkles className="text-blue-600" size={20} />
              <h4 className="font-bold text-blue-900">AI Post-Admission Automations</h4>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex items-center gap-3 bg-white p-3 rounded-xl border border-blue-200">
                <Smartphone className="text-blue-600" size={18} />
                <p className="text-xs font-medium text-slate-700">Auto Welcome WhatsApp + SMS</p>
              </div>
              <div className="flex items-center gap-3 bg-white p-3 rounded-xl border border-blue-200">
                <CreditCard className="text-blue-600" size={18} />
                <p className="text-xs font-medium text-slate-700">Fee Structure Auto-Assigned</p>
              </div>
              <div className="flex items-center gap-3 bg-white p-3 rounded-xl border border-blue-200">
                <Calendar className="text-blue-600" size={18} />
                <p className="text-xs font-medium text-slate-700">Orientation Reminder Scheduled</p>
              </div>
              <div className="flex items-center gap-3 bg-white p-3 rounded-xl border border-blue-200">
                <FileText className="text-blue-600" size={18} />
                <p className="text-xs font-medium text-slate-700">ID Card Generated</p>
              </div>
            </div>
          </div>

          <button type="button" className="w-full bg-blue-600 text-white py-4 rounded-xl font-bold hover:bg-blue-700 transition-all flex items-center justify-center gap-2 shadow-xl shadow-blue-200">
            <UserCheck size={20} />
            Complete Admission & Notify AI
          </button>
        </form>
      </div>
    </div>
  );
}
