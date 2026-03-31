import React from 'react';
import { 
  Users, 
  UserCheck, 
  CreditCard, 
  TrendingUp, 
  ArrowUpRight, 
  ArrowDownRight,
  GraduationCap,
  Bell
} from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  AreaChart,
  Area
} from 'recharts';
import { motion } from 'framer-motion';
import { cn } from '../../lib/utils';
import { dbService } from '../../services/db';
import { mockStudents, mockTeachers, mockClasses, mockParents } from '../../data/mockData';
import { toast } from 'sonner';

const stats = [
  { label: 'Total Students', value: '1,240', icon: Users, trend: '+12%', color: 'blue' },
  { label: 'Total Teachers', value: '84', icon: UserCheck, trend: '+3%', color: 'indigo' },
  { label: 'Fee Collection', value: '₹4.2M', icon: CreditCard, trend: '+18%', color: 'emerald' },
  { label: 'Avg. Attendance', value: '94.2%', icon: TrendingUp, trend: '-1.2%', color: 'amber' },
];

const attendanceData = [
  { name: 'Mon', students: 95, teachers: 98 },
  { name: 'Tue', students: 92, teachers: 96 },
  { name: 'Wed', students: 94, teachers: 97 },
  { name: 'Thu', students: 96, teachers: 99 },
  { name: 'Fri', students: 91, teachers: 95 },
];

const feeData = [
  { month: 'Jan', amount: 450000 },
  { month: 'Feb', amount: 520000 },
  { month: 'Mar', amount: 480000 },
  { month: 'Apr', amount: 610000 },
  { month: 'May', amount: 550000 },
];

export const AdminDashboard: React.FC = () => {
  const handleSeedData = async () => {
    const promise = async () => {
      // Seed Classes
      for (const cls of mockClasses) {
        await dbService.create('classes', cls);
      }
      // Seed Parents
      for (const parent of mockParents) {
        await dbService.create('parents', parent);
      }
      // Seed Students
      for (const student of mockStudents) {
        await dbService.create('students', student);
      }
      // Seed Teachers
      for (const teacher of mockTeachers) {
        await dbService.create('teachers', teacher);
      }
    };

    toast.promise(promise(), {
      loading: 'Seeding database...',
      success: 'Database seeded successfully!',
      error: 'Failed to seed database',
    });
  };

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-blue-900">Dashboard Overview</h2>
          <p className="text-blue-400 text-sm">Welcome back, Admin! Here's what's happening today.</p>
        </div>
        <button 
          onClick={handleSeedData}
          className="px-4 py-2 bg-blue-50 text-blue-600 rounded-xl text-sm font-bold hover:bg-blue-100 transition-all"
        >
          Seed Database
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            key={stat.label} 
            className="bg-white p-6 rounded-2xl shadow-sm border border-blue-50 hover:shadow-xl hover:shadow-blue-900/5 transition-all group"
          >
            <div className="flex items-start justify-between">
              <div className={cn(
                "p-3 rounded-xl",
                stat.color === 'blue' && "bg-blue-50 text-blue-600",
                stat.color === 'indigo' && "bg-indigo-50 text-indigo-600",
                stat.color === 'emerald' && "bg-emerald-50 text-emerald-600",
                stat.color === 'amber' && "bg-amber-50 text-amber-600",
              )}>
                <stat.icon className="w-6 h-6" />
              </div>
              <div className={cn(
                "flex items-center gap-1 text-xs font-bold px-2 py-1 rounded-lg",
                stat.trend.startsWith('+') ? "bg-emerald-50 text-emerald-600" : "bg-red-50 text-red-600"
              )}>
                {stat.trend.startsWith('+') ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                {stat.trend}
              </div>
            </div>
            <div className="mt-4">
              <p className="text-sm font-medium text-blue-400">{stat.label}</p>
              <h3 className="text-2xl font-bold text-blue-900 mt-1">{stat.value}</h3>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white p-8 rounded-3xl shadow-sm border border-blue-50"
        >
          <div className="flex items-center justify-between mb-8">
            <div>
              <h3 className="text-lg font-bold text-blue-900">Attendance Overview</h3>
              <p className="text-sm text-blue-400">Daily attendance percentage for this week</p>
            </div>
            <select className="bg-blue-50 border-none rounded-xl px-4 py-2 text-sm font-medium text-blue-600 outline-none">
              <option>This Week</option>
              <option>Last Week</option>
            </select>
          </div>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={attendanceData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F1F5F9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#94A3B8', fontSize: 12 }} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#94A3B8', fontSize: 12 }} />
                <Tooltip 
                  cursor={{ fill: '#F8FAFC' }}
                  contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                />
                <Bar dataKey="students" fill="#2563EB" radius={[6, 6, 0, 0]} barSize={20} />
                <Bar dataKey="teachers" fill="#818CF8" radius={[6, 6, 0, 0]} barSize={20} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white p-8 rounded-3xl shadow-sm border border-blue-50"
        >
          <div className="flex items-center justify-between mb-8">
            <div>
              <h3 className="text-lg font-bold text-blue-900">Fee Collection</h3>
              <p className="text-sm text-blue-400">Monthly revenue from tuition and transport</p>
            </div>
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1 text-xs font-bold text-emerald-600 bg-emerald-50 px-2 py-1 rounded-lg">
                <ArrowUpRight className="w-3 h-3" />
                18%
              </div>
            </div>
          </div>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={feeData}>
                <defs>
                  <linearGradient id="colorFees" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#2563EB" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#2563EB" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F1F5F9" />
                <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: '#94A3B8', fontSize: 12 }} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#94A3B8', fontSize: 12 }} />
                <Tooltip 
                  contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                />
                <Area type="monotone" dataKey="amount" stroke="#2563EB" strokeWidth={3} fillOpacity={1} fill="url(#colorFees)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </motion.div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-white rounded-3xl shadow-sm border border-blue-50 overflow-hidden">
          <div className="p-6 border-b border-blue-50 flex items-center justify-between">
            <h3 className="text-lg font-bold text-blue-900">Recent Activities</h3>
            <button className="text-sm font-bold text-blue-600 hover:underline">View All</button>
          </div>
          <div className="divide-y divide-blue-50">
            {/* Recent Activities List */}
            {[
              { user: 'Arjun Sharma', action: 'marked Present', time: '10 mins ago', type: 'attendance' },
              { user: 'Priya Patel', action: 'paid Tuition Fee', time: '25 mins ago', type: 'fee' },
              { user: 'Vikram Singh', action: 'added Physics marks', time: '1 hour ago', type: 'marks' },
              { user: 'School Admin', action: 'sent Holiday notice', time: '2 hours ago', type: 'notice' },
            ].map((activity, i) => (
              <motion.div 
                key={i} 
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 + (i * 0.05) }}
                className="p-4 flex items-center gap-4 hover:bg-blue-50/30 transition-all"
              >
                <div className={cn(
                  "w-10 h-10 rounded-full flex items-center justify-center",
                  activity.type === 'attendance' && "bg-blue-100 text-blue-600",
                  activity.type === 'fee' && "bg-emerald-100 text-emerald-600",
                  activity.type === 'marks' && "bg-purple-100 text-purple-600",
                  activity.type === 'notice' && "bg-amber-100 text-amber-600",
                )}>
                  {activity.type === 'attendance' && <Users className="w-5 h-5" />}
                  {activity.type === 'fee' && <CreditCard className="w-5 h-5" />}
                  {activity.type === 'marks' && <GraduationCap className="w-5 h-5" />}
                  {activity.type === 'notice' && <Bell className="w-5 h-5" />}
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-blue-900">
                    <span className="font-bold">{activity.user}</span> {activity.action}
                  </p>
                  <p className="text-xs text-blue-400">{activity.time}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="bg-blue-600 rounded-3xl p-8 text-white shadow-xl shadow-blue-200 relative overflow-hidden"
        >
          <div className="relative z-10">
            <h3 className="text-xl font-bold mb-2">Upcoming Events</h3>
            <p className="text-blue-100 text-sm mb-6">Don't miss these school activities</p>
            
            <div className="space-y-4">
              {[
                { date: '10 Apr', title: 'Final Term Exams', time: '09:00 AM' },
                { date: '15 Apr', title: 'Annual Sports Day', time: '08:30 AM' },
                { date: '22 Apr', title: 'Parent-Teacher Meet', time: '10:00 AM' },
              ].map((event, i) => (
                <motion.div 
                  key={i} 
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.2 + (i * 0.1) }}
                  whileHover={{ scale: 1.02 }}
                  className="flex items-center gap-4 bg-white/10 p-4 rounded-2xl backdrop-blur-sm border border-white/10"
                >
                  <div className="bg-white text-blue-600 w-12 h-12 rounded-xl flex flex-col items-center justify-center font-bold">
                    <span className="text-xs">{event.date.split(' ')[1]}</span>
                    <span className="text-sm leading-none">{event.date.split(' ')[0]}</span>
                  </div>
                  <div>
                    <p className="font-bold text-sm">{event.title}</p>
                    <p className="text-xs text-blue-100">{event.time}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
          <div className="absolute -bottom-12 -right-12 w-48 h-48 bg-white/10 rounded-full blur-3xl"></div>
          <div className="absolute -top-12 -left-12 w-48 h-48 bg-white/10 rounded-full blur-3xl"></div>
        </motion.div>
      </div>
    </div>
  );
};


