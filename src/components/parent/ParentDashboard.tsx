import React from 'react';
import { 
  Users, 
  Clock, 
  CreditCard, 
  GraduationCap, 
  Bell, 
  ArrowUpRight, 
  CheckCircle2,
  AlertCircle,
  MapPin
} from 'lucide-react';
import { mockStudents, mockNotifications } from '../../data/mockData';
import { motion } from 'framer-motion';
import { cn } from '../../lib/utils';

export const ParentDashboard: React.FC = () => {
  const child = mockStudents[0]; // Simulating parent of Arjun

  return (
    <div className="space-y-8">
      <div className="bg-gradient-to-r from-blue-600 to-indigo-700 p-8 rounded-[2.5rem] text-white shadow-xl shadow-blue-200 relative overflow-hidden">
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-8">
          <div className="flex items-center gap-6">
            <div className="w-24 h-24 bg-white/20 backdrop-blur-md rounded-3xl flex items-center justify-center border border-white/20 shadow-2xl">
              <span className="text-4xl font-bold">{child.name.charAt(0)}</span>
            </div>
            <div>
              <h2 className="text-3xl font-bold tracking-tight">Welcome back, Mr. Sharma</h2>
              <p className="text-blue-100 mt-1">Here's a summary of {child.name}'s performance today.</p>
            </div>
          </div>
          <div className="flex gap-4">
            <div className="bg-white/10 backdrop-blur-md px-6 py-3 rounded-2xl border border-white/10">
              <p className="text-xs text-blue-100 font-bold uppercase tracking-widest">Current Status</p>
              <p className="text-2xl font-bold flex items-center gap-2">
                <span className="w-2 h-2 bg-emerald-400 rounded-full animate-ping"></span>
                {child.inOutStatus}
              </p>
            </div>
          </div>
        </div>
        <div className="absolute -bottom-24 -right-24 w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white p-8 rounded-3xl shadow-sm border border-blue-50"
            >
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-bold text-blue-900">Fee Status</h3>
                <CreditCard className="w-5 h-5 text-blue-300" />
              </div>
              <div className="flex items-end justify-between">
                <div>
                  <p className="text-xs text-blue-400 font-bold uppercase tracking-widest">Paid Amount</p>
                  <p className="text-3xl font-bold text-blue-900">₹35,000</p>
                </div>
                <div className="text-right">
                  <p className="text-xs text-blue-400 font-bold uppercase tracking-widest">Pending</p>
                  <p className="text-xl font-bold text-red-500">₹15,000</p>
                </div>
              </div>
              <button className="w-full mt-6 py-3 bg-blue-50 text-blue-600 rounded-2xl font-bold hover:bg-blue-100 transition-all">
                View Fee Details
              </button>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-white p-8 rounded-3xl shadow-sm border border-blue-50"
            >
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-bold text-blue-900">Latest Result</h3>
                <GraduationCap className="w-5 h-5 text-blue-300" />
              </div>
              <div className="flex items-center gap-6">
                <div className="w-16 h-16 bg-emerald-50 text-emerald-600 rounded-2xl flex items-center justify-center text-2xl font-bold">
                  A+
                </div>
                <div>
                  <p className="text-sm font-bold text-blue-900">Final Term 2026</p>
                  <p className="text-xs text-blue-400">Rank: 3rd in Class</p>
                </div>
              </div>
              <button className="w-full mt-6 py-3 bg-blue-600 text-white rounded-2xl font-bold shadow-lg shadow-blue-200 hover:bg-blue-700 transition-all">
                Download Report Card
              </button>
            </motion.div>
          </div>

          <div className="bg-white rounded-3xl shadow-sm border border-blue-50 overflow-hidden">
            <div className="p-6 border-b border-blue-50 flex items-center justify-between">
              <h3 className="text-lg font-bold text-blue-900">In-Out Timeline</h3>
              <Clock className="w-5 h-5 text-blue-300" />
            </div>
            <div className="p-6 space-y-6">
              {[
                { time: '08:00 AM', action: 'Entered School', location: 'Main Gate', type: 'IN' },
                { time: '02:30 PM', action: 'Left School', location: 'Main Gate', type: 'OUT' },
              ].map((log, i) => (
                <div key={i} className="flex gap-4">
                  <div className="flex flex-col items-center">
                    <div className={cn(
                      "w-4 h-4 rounded-full border-2 border-white shadow-sm",
                      log.type === 'IN' ? "bg-emerald-500" : "bg-red-500"
                    )}></div>
                    {i === 0 && <div className="w-0.5 h-full bg-blue-50 mt-1"></div>}
                  </div>
                  <div className="flex-1 pb-6">
                    <div className="flex items-center justify-between">
                      <p className="text-sm font-bold text-blue-900">{log.action}</p>
                      <span className="text-xs font-bold text-blue-400">{log.time}</span>
                    </div>
                    <p className="text-xs text-blue-400 flex items-center gap-1 mt-1">
                      <MapPin className="w-3 h-3" />
                      {log.location}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-8">
          <div className="bg-white p-8 rounded-3xl shadow-sm border border-blue-50">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-bold text-blue-900">Notifications</h3>
              <Bell className="w-5 h-5 text-blue-300" />
            </div>
            <div className="space-y-4">
              {mockNotifications.slice(0, 3).map((notif) => (
                <div key={notif.id} className="p-4 bg-blue-50/50 rounded-2xl border border-blue-50 group hover:bg-white hover:shadow-lg hover:shadow-blue-900/5 transition-all cursor-pointer">
                  <div className="flex items-center gap-3 mb-2">
                    <span className={cn(
                      "w-2 h-2 rounded-full",
                      notif.type === 'holiday' && "bg-emerald-500",
                      notif.type === 'exam' && "bg-blue-500",
                      notif.type === 'emergency' && "bg-red-500",
                    )}></span>
                    <h4 className="text-sm font-bold text-blue-900">{notif.title}</h4>
                  </div>
                  <p className="text-xs text-blue-400 line-clamp-2 leading-relaxed">{notif.message}</p>
                </div>
              ))}
            </div>
            <button className="w-full mt-6 text-sm font-bold text-blue-600 hover:underline">View All Notifications</button>
          </div>

          <div className="bg-blue-50 p-8 rounded-3xl border border-blue-100">
            <h3 className="text-lg font-bold text-blue-900 mb-4">Quick Actions</h3>
            <div className="grid grid-cols-2 gap-4">
              <button className="p-4 bg-white rounded-2xl shadow-sm border border-blue-50 flex flex-col items-center gap-2 hover:scale-105 transition-all">
                <CreditCard className="w-6 h-6 text-blue-600" />
                <span className="text-xs font-bold text-blue-900">Pay Fees</span>
              </button>
              <button className="p-4 bg-white rounded-2xl shadow-sm border border-blue-50 flex flex-col items-center gap-2 hover:scale-105 transition-all">
                <GraduationCap className="w-6 h-6 text-blue-600" />
                <span className="text-xs font-bold text-blue-900">Results</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
