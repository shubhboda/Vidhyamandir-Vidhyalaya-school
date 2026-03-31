import React, { useState } from 'react';
import { Search, Filter, CheckCircle2, XCircle, Download, Calendar as CalendarIcon } from 'lucide-react';
import { mockStudents } from '../../data/mockData';
import { motion } from 'framer-motion';
import { cn } from '../../lib/utils';

export const AttendanceSystem: React.FC = () => {
  const [selectedClass, setSelectedClass] = useState('10th');
  const [attendance, setAttendance] = useState<Record<string, 'Present' | 'Absent'>>({});

  const toggleAttendance = (id: string, status: 'Present' | 'Absent') => {
    setAttendance(prev => ({ ...prev, [id]: status }));
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white p-6 rounded-3xl shadow-sm border border-blue-50">
        <div>
          <h2 className="text-2xl font-bold text-blue-900">Attendance Marking</h2>
          <p className="text-blue-400 text-sm">Mark daily attendance for students</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 bg-blue-50 px-4 py-2 rounded-xl border border-blue-100">
            <CalendarIcon className="w-4 h-4 text-blue-600" />
            <span className="text-sm font-bold text-blue-900">{new Date().toLocaleDateString()}</span>
          </div>
          <button className="flex items-center gap-2 bg-blue-600 text-white px-6 py-2.5 rounded-xl font-bold shadow-lg shadow-blue-200 hover:bg-blue-700 transition-all">
            Submit Attendance
          </button>
        </div>
      </div>

      <div className="flex items-center gap-4 bg-white p-4 rounded-2xl shadow-sm border border-blue-50">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-blue-300 w-5 h-5" />
          <input 
            type="text" 
            placeholder="Search by name or roll no..." 
            className="w-full pl-10 pr-4 py-2 bg-blue-50/50 rounded-xl outline-none text-sm"
          />
        </div>
        <select 
          value={selectedClass}
          onChange={(e) => setSelectedClass(e.target.value)}
          className="bg-blue-50 px-4 py-2 rounded-xl text-sm font-bold text-blue-900 outline-none border-none"
        >
          <option value="c2">Class 9th</option>
          <option value="c1">Class 10th</option>
        </select>
        <button className="p-2 text-blue-600 bg-blue-50 rounded-xl">
          <Filter className="w-5 h-5" />
        </button>
      </div>

      <div className="bg-white rounded-3xl shadow-sm border border-blue-50 overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-blue-50/50">
              <th className="px-6 py-4 text-sm font-bold text-blue-900">Roll No</th>
              <th className="px-6 py-4 text-sm font-bold text-blue-900">Student Name</th>
              <th className="px-6 py-4 text-sm font-bold text-blue-900">Class</th>
              <th className="px-6 py-4 text-sm font-bold text-blue-900">Status</th>
              <th className="px-6 py-4 text-sm font-bold text-blue-900 text-center">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-blue-50">
            {mockStudents.filter(s => s.classId === selectedClass).map((student) => (
              <motion.tr 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                key={student.id} 
                className="hover:bg-blue-50/30 transition-all"
              >
                <td className="px-6 py-4 text-sm font-bold text-blue-900">{student.rollNo}</td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 font-bold text-xs">
                      {student.name.charAt(0)}
                    </div>
                    <span className="text-sm font-medium text-blue-900">{student.name}</span>
                  </div>
                </td>
                <td className="px-6 py-4 text-sm text-blue-400">{student.classId}</td>
                <td className="px-6 py-4">
                  {attendance[student.id] ? (
                    <span className={cn(
                      "px-3 py-1 rounded-full text-xs font-bold",
                      attendance[student.id] === 'Present' ? "bg-emerald-50 text-emerald-600" : "bg-red-50 text-red-600"
                    )}>
                      {attendance[student.id]}
                    </span>
                  ) : (
                    <span className="text-xs text-blue-300 italic">Not marked</span>
                  )}
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center justify-center gap-2">
                    <button 
                      onClick={() => toggleAttendance(student.id, 'Present')}
                      className={cn(
                        "p-2 rounded-xl transition-all",
                        attendance[student.id] === 'Present' ? "bg-emerald-600 text-white" : "bg-emerald-50 text-emerald-600 hover:bg-emerald-100"
                      )}
                    >
                      <CheckCircle2 className="w-5 h-5" />
                    </button>
                    <button 
                      onClick={() => toggleAttendance(student.id, 'Absent')}
                      className={cn(
                        "p-2 rounded-xl transition-all",
                        attendance[student.id] === 'Absent' ? "bg-red-600 text-white" : "bg-red-50 text-red-600 hover:bg-red-100"
                      )}
                    >
                      <XCircle className="w-5 h-5" />
                    </button>
                  </div>
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="flex items-center justify-between bg-white p-6 rounded-3xl shadow-sm border border-blue-50">
        <div className="flex gap-8">
          <div>
            <p className="text-xs text-blue-400 font-bold uppercase tracking-wider">Total Students</p>
            <p className="text-xl font-bold text-blue-900">{mockStudents.length}</p>
          </div>
          <div>
            <p className="text-xs text-emerald-400 font-bold uppercase tracking-wider">Present</p>
            <p className="text-xl font-bold text-emerald-600">{Object.values(attendance).filter(v => v === 'Present').length}</p>
          </div>
          <div>
            <p className="text-xs text-red-400 font-bold uppercase tracking-wider">Absent</p>
            <p className="text-xl font-bold text-red-600">{Object.values(attendance).filter(v => v === 'Absent').length}</p>
          </div>
        </div>
        <button className="flex items-center gap-2 text-blue-600 font-bold hover:underline">
          <Download className="w-4 h-4" />
          Download Report
        </button>
      </div>
    </div>
  );
};
