import React from 'react';
import { Users, Search, Plus, Mail, Phone, MapPin, MoreVertical, Edit2, Trash2, ExternalLink } from 'lucide-react';
import { mockStudents } from '../../data/mockData';
import { motion } from 'framer-motion';
import { cn } from '../../lib/utils';

export const StudentManagement: React.FC = () => {
  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white p-6 rounded-3xl shadow-sm border border-blue-50">
        <div>
          <h2 className="text-2xl font-bold text-blue-900">Student Management</h2>
          <p className="text-blue-400 text-sm">Manage student profiles, academic records, and parent details</p>
        </div>
        <button className="flex items-center gap-2 bg-blue-600 text-white px-6 py-2.5 rounded-xl font-bold shadow-lg shadow-blue-200 hover:bg-blue-700 transition-all">
          <Plus className="w-5 h-5" />
          Add New Student
        </button>
      </div>

      <div className="flex items-center gap-4 bg-white p-4 rounded-2xl shadow-sm border border-blue-50">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-blue-300 w-5 h-5" />
          <input 
            type="text" 
            placeholder="Search students by name, roll no, or class..." 
            className="w-full pl-10 pr-4 py-2 bg-blue-50/50 rounded-xl outline-none text-sm"
          />
        </div>
        <select className="bg-blue-50 px-4 py-2 rounded-xl text-sm font-bold text-blue-900 outline-none border-none">
          <option>All Classes</option>
          <option>Class 10th</option>
          <option>Class 9th</option>
        </select>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
        {mockStudents.map((student, i) => (
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.1 }}
            whileHover={{ y: -5 }}
            key={student.id} 
            className="bg-white rounded-3xl shadow-sm border border-blue-50 overflow-hidden group hover:shadow-xl hover:shadow-blue-900/5 transition-all"
          >
            <div className="p-8 space-y-6">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-4">
                  <motion.div 
                    whileHover={{ rotate: 10, scale: 1.1 }}
                    className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center text-blue-600 font-bold text-2xl border-2 border-white shadow-sm"
                  >
                    {student.name.split(' ').map(n => n[0]).join('')}
                  </motion.div>
                  <div>
                    <h3 className="text-lg font-bold text-blue-900">{student.name}</h3>
                    <span className="text-xs font-bold text-blue-600 bg-blue-50 px-2 py-1 rounded-lg uppercase tracking-wider">Roll: {student.rollNo}</span>
                  </div>
                </div>
                <motion.button 
                  whileHover={{ rotate: 90 }}
                  className="p-2 text-blue-300 hover:bg-blue-50 rounded-xl transition-all"
                >
                  <MoreVertical className="w-5 h-5" />
                </motion.button>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="p-3 bg-blue-50/50 rounded-2xl">
                  <p className="text-[10px] font-bold text-blue-300 uppercase tracking-widest">Class ID</p>
                  <p className="text-sm font-bold text-blue-900">{student.classId}</p>
                </div>
                <div className="p-3 bg-blue-50/50 rounded-2xl">
                  <p className="text-[10px] font-bold text-blue-300 uppercase tracking-widest">Status</p>
                  <p className="text-sm font-bold text-blue-900">{student.status}</p>
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex items-center gap-3 text-sm text-blue-400">
                  <Phone className="w-4 h-4 text-blue-300" />
                  {student.phone}
                </div>
                <div className="flex items-center gap-3 text-sm text-blue-400">
                  <MapPin className="w-4 h-4 text-blue-300" />
                  {student.address}
                </div>
              </div>

              <div className="pt-6 border-t border-blue-50 flex items-center justify-between">
                <div>
                  <p className="text-[10px] font-bold text-blue-300 uppercase tracking-widest">Parent ID</p>
                  <p className="text-sm font-bold text-blue-900">{student.parentId}</p>
                </div>
                <div className="text-right">
                  <p className="text-[10px] font-bold text-blue-300 uppercase tracking-widest">In-Out</p>
                  <span className={cn(
                    "text-xs font-bold px-2 py-1 rounded-lg",
                    student.inOutStatus === 'Inside' ? "bg-emerald-50 text-emerald-600" : "bg-red-50 text-red-600"
                  )}>
                    {student.inOutStatus}
                  </span>
                </div>
              </div>
            </div>
            <div className="flex border-t border-blue-50">
              <button className="flex-1 py-4 flex items-center justify-center gap-2 text-sm font-bold text-blue-600 hover:bg-blue-50 transition-all">
                <Edit2 className="w-4 h-4" />
                Edit
              </button>
              <div className="w-px bg-blue-50"></div>
              <button className="flex-1 py-4 flex items-center justify-center gap-2 text-sm font-bold text-indigo-600 hover:bg-indigo-50 transition-all">
                <ExternalLink className="w-4 h-4" />
                Profile
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};
