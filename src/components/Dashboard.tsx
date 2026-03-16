import React from 'react';
import { 
  Users, 
  CreditCard, 
  CheckSquare, 
  MessageSquare, 
  PhoneCall, 
  Clock,
  ArrowUpRight,
  Sparkles
} from 'lucide-react';
import { dummyAIActivities } from '../data/dummyData';
import AIBadge from './AIBadge';
import { cn } from '../utils';

const stats = [
  { label: 'Total Students', value: '1,284', icon: Users, color: 'text-blue-600 bg-blue-50', trend: '+12%' },
  { label: 'Pending Fees', value: '₹4.2L', icon: CreditCard, color: 'text-orange-600 bg-orange-50', trend: '-5%' },
  { label: "Today's Attendance", value: '92%', icon: CheckSquare, color: 'text-emerald-600 bg-emerald-50', trend: '+2%' },
  { label: 'Active Leads', value: '456', icon: MessageSquare, color: 'text-indigo-600 bg-indigo-50', trend: '+18%' },
  { label: 'Calls Made Today', value: '124', icon: PhoneCall, color: 'text-violet-600 bg-violet-50', trend: '+24%' },
  { label: 'Calls Picked Up', value: '89', icon: PhoneCall, color: 'text-pink-600 bg-pink-50', trend: '+15%' },
];

export default function Dashboard() {
  return (
    <div className="space-y-8">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {stats.map((stat) => (
          <div key={stat.label} className="bg-white p-6 rounded-2xl border border-slate-200/60 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex justify-between items-start">
              <div className={cn("p-2.5 rounded-xl", stat.color)}>
                <stat.icon size={20} />
              </div>
              <div className="flex items-center gap-1 text-emerald-600 text-xs font-semibold bg-emerald-50/50 px-2 py-1 rounded-lg border border-emerald-100/50">
                <ArrowUpRight size={14} />
                {stat.trend}
              </div>
            </div>
            <div className="mt-5">
              <p className="text-slate-500 text-sm font-medium">{stat.label}</p>
              <h3 className="text-3xl font-semibold text-slate-800 mt-1 tracking-tight">{stat.value}</h3>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* AI Activity Feed */}
        <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-200/60 shadow-sm overflow-hidden">
          <div className="p-6 border-b border-slate-100/60 flex justify-between items-center">
            <h3 className="text-base font-semibold text-slate-800 flex items-center gap-2">
              <Sparkles className="text-orange-500" size={18} />
              Live AI Activity Feed
            </h3>
            <button className="text-blue-600 text-sm font-medium hover:underline">View All</button>
          </div>
          <div className="p-6 space-y-6">
            {dummyAIActivities.map((activity) => (
              <div key={activity.id} className="flex gap-4 items-start">
                <div className="w-10 h-10 rounded-full bg-orange-50/50 border border-orange-100/50 flex items-center justify-center flex-shrink-0">
                  <Sparkles className="text-orange-500" size={16} />
                </div>
                <div className="flex-1 pt-1">
                  <div className="flex justify-between items-start">
                    <p className="text-slate-700 text-sm font-medium">{activity.text}</p>
                    <span className="text-xs text-slate-400 whitespace-nowrap">{activity.time}</span>
                  </div>
                  <div className="mt-2">
                    <AIBadge label="Automated Action" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* AI Tasks Pending */}
        <div className="bg-white rounded-2xl border border-slate-200/60 shadow-sm overflow-hidden">
          <div className="p-6 border-b border-slate-100/60">
            <h3 className="text-base font-semibold text-slate-800">AI Tasks Pending</h3>
          </div>
          <div className="p-6 space-y-4">
            {[
              { task: 'Follow-up with 12 new leads', priority: 'High' },
              { task: 'Send fee reminders to 45 students', priority: 'Medium' },
              { task: 'Generate monthly reports', priority: 'Low' },
              { task: 'Analyze batch performance', priority: 'High' },
            ].map((item, i) => (
              <div key={i} className="flex items-center justify-between p-4 bg-slate-50/50 rounded-xl border border-slate-100/50">
                <div>
                  <p className="text-sm font-semibold text-slate-700">{item.task}</p>
                  <p className="text-xs text-slate-500 mt-1 font-medium">Priority: {item.priority}</p>
                </div>
                <button className="bg-white border border-slate-200 text-slate-700 px-3 py-1.5 rounded-lg text-xs font-semibold hover:bg-slate-50 hover:text-blue-600 hover:border-blue-200 transition-colors shadow-sm">
                  Run AI
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
