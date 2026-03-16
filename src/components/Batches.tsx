import React from 'react';
import { 
  Plus, 
  Users, 
  Clock, 
  User, 
  AlertTriangle, 
  TrendingUp,
  Sparkles,
  MoreVertical
} from 'lucide-react';
import { dummyBatches } from '../data/dummyData';
import AIBadge from './AIBadge';
import { cn } from '../utils';

export default function Batches() {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h3 className="text-2xl font-bold text-slate-800">Batch Management</h3>
        <button className="bg-blue-600 text-white px-6 py-2 rounded-lg font-bold hover:bg-blue-700 transition-colors flex items-center gap-2">
          <Plus size={18} />
          Create New Batch
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {dummyBatches.map((batch) => {
          const isOverfull = batch.studentCount >= batch.capacity * 0.9;
          const isUnderperforming = batch.performance < 70;

          return (
            <div key={batch.id} className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden hover:shadow-md transition-shadow">
              <div className="p-6 border-b border-slate-100">
                <div className="flex justify-between items-start">
                  <div>
                    <h4 className="text-lg font-bold text-slate-800">{batch.name}</h4>
                    <p className="text-sm text-slate-500 font-medium">{batch.subject}</p>
                  </div>
                  <button className="p-1 text-slate-400 hover:bg-slate-100 rounded">
                    <MoreVertical size={18} />
                  </button>
                </div>
              </div>
              
              <div className="p-6 space-y-4">
                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-2 text-slate-600">
                    <Users size={16} />
                    <span>Strength</span>
                  </div>
                  <span className={cn("font-bold", isOverfull ? "text-orange-600" : "text-slate-800")}>
                    {batch.studentCount} / {batch.capacity}
                  </span>
                </div>
                
                <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                  <div 
                    className={cn("h-full transition-all duration-500", isOverfull ? "bg-orange-500" : "bg-blue-500")}
                    style={{ width: `${(batch.studentCount / batch.capacity) * 100}%` }}
                  ></div>
                </div>

                <div className="grid grid-cols-2 gap-4 pt-2">
                  <div className="space-y-1">
                    <div className="flex items-center gap-1.5 text-slate-500 text-[10px] font-bold uppercase">
                      <Clock size={12} />
                      Timing
                    </div>
                    <p className="text-xs font-bold text-slate-700">{batch.timing}</p>
                  </div>
                  <div className="space-y-1">
                    <div className="flex items-center gap-1.5 text-slate-500 text-[10px] font-bold uppercase">
                      <User size={12} />
                      Faculty
                    </div>
                    <p className="text-xs font-bold text-slate-700">{batch.faculty}</p>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-100">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-1.5 text-slate-600 text-xs font-bold">
                      <TrendingUp size={14} />
                      Performance
                    </div>
                    <span className={cn("text-xs font-bold", isUnderperforming ? "text-red-500" : "text-emerald-500")}>
                      {batch.performance}%
                    </span>
                  </div>
                  
                  {/* AI Alerts */}
                  <div className="space-y-2">
                    {isOverfull && (
                      <div className="flex items-center gap-2 bg-orange-50 text-orange-700 p-2 rounded-lg text-[10px] font-bold border border-orange-100">
                        <AlertTriangle size={12} />
                        AI ALERT: BATCH NEAR CAPACITY
                      </div>
                    )}
                    {isUnderperforming && (
                      <div className="flex items-center gap-2 bg-red-50 text-red-700 p-2 rounded-lg text-[10px] font-bold border border-red-100">
                        <Sparkles size={12} />
                        AI SUGGESTION: SCHEDULE REVISION
                      </div>
                    )}
                    {!isOverfull && !isUnderperforming && (
                      <div className="flex items-center gap-2 bg-emerald-50 text-emerald-700 p-2 rounded-lg text-[10px] font-bold border border-emerald-100">
                        <Sparkles size={12} />
                        AI STATUS: PERFORMING OPTIMALLY
                      </div>
                    )}
                  </div>
                </div>
              </div>
              
              <div className="px-6 py-4 bg-slate-50 border-t border-slate-100">
                <button className="w-full text-blue-600 text-xs font-bold hover:underline">View All Students</button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
