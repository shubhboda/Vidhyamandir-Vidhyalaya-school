import React from 'react';
import { UserCheck, Search, Plus, Mail, Phone, Calendar, MoreVertical, Edit2, Trash2 } from 'lucide-react';
import { mockTeachers } from '../../data/mockData';
import { motion } from 'framer-motion';
import { cn } from '../../lib/utils';

export const TeacherManagement: React.FC = () => {
  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white p-6 rounded-3xl shadow-sm border border-blue-50">
        <div>
          <h2 className="text-2xl font-bold text-blue-900">Teacher Management</h2>
          <p className="text-blue-400 text-sm">Manage staff profiles, salaries, and subject allocations</p>
        </div>
        <button className="flex items-center gap-2 bg-blue-600 text-white px-6 py-2.5 rounded-xl font-bold shadow-lg shadow-blue-200 hover:bg-blue-700 transition-all">
          <Plus className="w-5 h-5" />
          Add New Teacher
        </button>
      </div>

      <div className="flex items-center gap-4 bg-white p-4 rounded-2xl shadow-sm border border-blue-50">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-blue-300 w-5 h-5" />
          <input 
            type="text" 
            placeholder="Search teachers by name, subject, or ID..." 
            className="w-full pl-10 pr-4 py-2 bg-blue-50/50 rounded-xl outline-none text-sm"
          />
        </div>
        <select className="bg-blue-50 px-4 py-2 rounded-xl text-sm font-bold text-blue-900 outline-none border-none">
          <option>All Departments</option>
          <option>Science</option>
          <option>Mathematics</option>
          <option>Arts</option>
        </select>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
        {mockTeachers.map((teacher, i) => (
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.1 }}
            key={teacher.id} 
            className="bg-white rounded-3xl shadow-sm border border-blue-50 overflow-hidden group hover:shadow-xl hover:shadow-blue-900/5 transition-all"
          >
            <div className="p-8 space-y-6">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center text-white font-bold text-2xl shadow-lg shadow-blue-200">
                    {teacher.name.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-blue-900">{teacher.name}</h3>
                    <span className="text-xs font-bold text-blue-600 bg-blue-50 px-2 py-1 rounded-lg uppercase tracking-wider">{teacher.subject}</span>
                  </div>
                </div>
                <button className="p-2 text-blue-300 hover:bg-blue-50 rounded-xl transition-all">
                  <MoreVertical className="w-5 h-5" />
                </button>
              </div>

              <div className="space-y-3">
                <div className="flex items-center gap-3 text-sm text-blue-400">
                  <Mail className="w-4 h-4 text-blue-300" />
                  {teacher.email}
                </div>
                <div className="flex items-center gap-3 text-sm text-blue-400">
                  <Phone className="w-4 h-4 text-blue-300" />
                  {teacher.phone}
                </div>
              </div>

              <div className="pt-6 border-t border-blue-50 flex items-center justify-between">
                <div>
                  <p className="text-[10px] font-bold text-blue-300 uppercase tracking-widest">Monthly Salary</p>
                  <p className="text-lg font-bold text-blue-900">₹{teacher.salary.toLocaleString()}</p>
                </div>
              </div>
            </div>
            <div className="flex border-t border-blue-50">
              <button className="flex-1 py-4 flex items-center justify-center gap-2 text-sm font-bold text-blue-600 hover:bg-blue-50 transition-all">
                <Edit2 className="w-4 h-4" />
                Edit Profile
              </button>
              <div className="w-px bg-blue-50"></div>
              <button className="flex-1 py-4 flex items-center justify-center gap-2 text-sm font-bold text-red-500 hover:bg-red-50 transition-all">
                <Trash2 className="w-4 h-4" />
                Remove
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};
