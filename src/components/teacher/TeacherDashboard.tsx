import React from 'react';
import { 
  Users, 
  Calendar, 
  BookOpen, 
  CheckCircle,
  Clock,
  TrendingUp,
  Bell
} from 'lucide-react';
import { motion } from 'framer-motion';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  LineChart,
  Line
} from 'recharts';

const attendanceData = [
  { name: 'Mon', attendance: 95 },
  { name: 'Tue', attendance: 98 },
  { name: 'Wed', attendance: 92 },
  { name: 'Thu', attendance: 96 },
  { name: 'Fri', attendance: 94 },
];

const performanceData = [
  { name: 'Unit 1', avg: 78 },
  { name: 'Unit 2', avg: 82 },
  { name: 'Midterm', avg: 75 },
  { name: 'Unit 3', avg: 85 },
];

export const TeacherDashboard: React.FC = () => {
  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight">Teacher Dashboard</h1>
          <p className="text-slate-500 font-medium">Welcome back! Here's what's happening in your classes.</p>
        </div>
        <div className="flex gap-3">
          <button className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-xl text-sm font-bold text-slate-600 hover:bg-slate-50 transition-all">
            <Calendar className="w-4 h-4" />
            Schedule
          </button>
          <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 rounded-xl text-sm font-bold text-white hover:bg-blue-700 transition-all shadow-lg shadow-blue-200">
            <CheckCircle className="w-4 h-4" />
            Mark Attendance
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: 'Total Students', value: '124', icon: Users, color: 'blue' },
          { label: 'Classes Today', value: '4', icon: BookOpen, color: 'indigo' },
          { label: 'Avg. Attendance', value: '94%', icon: CheckCircle, color: 'emerald' },
          { label: 'Pending Marks', value: '12', icon: Clock, color: 'amber' },
        ].map((stat, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 flex items-center gap-4"
          >
            <div className={`w-12 h-12 bg-${stat.color}-50 rounded-2xl flex items-center justify-center`}>
              <stat.icon className={`text-${stat.color}-600 w-6 h-6`} />
            </div>
            <div>
              <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">{stat.label}</p>
              <p className="text-2xl font-black text-slate-900">{stat.value}</p>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-slate-100 space-y-6"
        >
          <div className="flex items-center justify-between">
            <h3 className="text-xl font-black text-slate-900 tracking-tight">Class Attendance</h3>
            <select className="text-xs font-bold text-slate-400 bg-slate-50 border-none rounded-lg outline-none px-2 py-1">
              <option>Class 10-A</option>
              <option>Class 10-B</option>
            </select>
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={attendanceData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 12, fontWeight: 600 }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 12, fontWeight: 600 }} />
                <Tooltip cursor={{ fill: '#f8fafc' }} contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }} />
                <Bar dataKey="attendance" fill="#2563eb" radius={[4, 4, 0, 0]} barSize={30} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-slate-100 space-y-6"
        >
          <div className="flex items-center justify-between">
            <h3 className="text-xl font-black text-slate-900 tracking-tight">Academic Performance</h3>
            <div className="flex items-center gap-2 text-xs font-bold text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full">
              <TrendingUp className="w-3 h-3" />
              +4.2% Improvement
            </div>
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={performanceData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 12, fontWeight: 600 }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 12, fontWeight: 600 }} />
                <Tooltip contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }} />
                <Line type="monotone" dataKey="avg" stroke="#6366f1" strokeWidth={4} dot={{ r: 6, fill: '#6366f1', strokeWidth: 2, stroke: '#fff' }} activeDot={{ r: 8 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </motion.div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="lg:col-span-2 bg-white rounded-[2.5rem] shadow-sm border border-slate-100 overflow-hidden"
        >
          <div className="p-8 border-b border-slate-50 flex items-center justify-between">
            <h3 className="text-xl font-black text-slate-900 tracking-tight">Upcoming Classes</h3>
            <button className="text-sm font-bold text-blue-600 hover:underline">View Full Timetable</button>
          </div>
          <div className="divide-y divide-slate-50">
            {[
              { time: '09:00 AM', subject: 'Mathematics', class: '10-A', room: 'Room 204' },
              { time: '10:30 AM', subject: 'Advanced Algebra', class: '12-B', room: 'Lab 1' },
              { time: '01:00 PM', subject: 'Geometry', class: '9-C', room: 'Room 102' },
            ].map((cls, i) => (
              <motion.div 
                key={i} 
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
                className="p-6 flex items-center justify-between hover:bg-slate-50 transition-all cursor-pointer group"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-slate-100 group-hover:bg-blue-600 group-hover:text-white transition-colors rounded-2xl flex items-center justify-center font-bold text-slate-500 text-xs text-center leading-tight">
                    {cls.time.split(' ')[0]}<br/>{cls.time.split(' ')[1]}
                  </div>
                  <div>
                    <p className="font-bold text-slate-900">{cls.subject}</p>
                    <p className="text-xs text-slate-400 font-bold uppercase tracking-widest">Class {cls.class} • {cls.room}</p>
                  </div>
                </div>
                <button className="px-4 py-2 bg-slate-50 text-slate-600 rounded-xl text-xs font-bold hover:bg-slate-100 transition-all">
                  View Details
                </button>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="bg-blue-900 rounded-[2.5rem] p-8 text-white shadow-xl shadow-blue-200 space-y-6"
        >
          <div className="flex items-center justify-between">
            <h3 className="text-xl font-black tracking-tight">Notifications</h3>
            <Bell className="w-5 h-5 text-blue-300 animate-bounce" />
          </div>
          <div className="space-y-4">
            {[
              { title: 'Staff Meeting', time: '2:30 PM Today', type: 'info' },
              { title: 'Submit Unit Test Marks', time: 'By Tomorrow', type: 'warning' },
              { title: 'New Student Enrolled', time: '10-A', type: 'success' },
            ].map((note, i) => (
              <motion.div 
                key={i} 
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ scale: 1.02 }}
                className="p-4 bg-white/10 rounded-2xl border border-white/10 space-y-1 cursor-pointer"
              >
                <p className="font-bold text-sm">{note.title}</p>
                <p className="text-xs text-blue-300 font-medium">{note.time}</p>
              </motion.div>
            ))}
          </div>
          <button className="w-full py-3 bg-white/10 hover:bg-white/20 rounded-xl text-sm font-bold transition-all border border-white/10">
            View All Notifications
          </button>
        </motion.div>
      </div>
    </div>
  );
};
