import React, { useState } from 'react';
import { CreditCard, Search, Download, Plus, AlertCircle, CheckCircle2, Clock } from 'lucide-react';
import { mockStudents, mockFeeRecords } from '../../data/mockData';
import { motion } from 'framer-motion';
import { cn } from '../../lib/utils';

export const FeeManagement: React.FC = () => {
  const [filter, setFilter] = useState<'All' | 'Paid' | 'Pending'>('All');

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-8 rounded-3xl shadow-sm border border-blue-50">
          <p className="text-sm font-medium text-blue-400">Total Expected</p>
          <h3 className="text-3xl font-bold text-blue-900 mt-1">₹12.5L</h3>
          <div className="mt-4 h-2 bg-blue-50 rounded-full overflow-hidden">
            <div className="h-full bg-blue-600 w-[75%]"></div>
          </div>
          <p className="text-xs text-blue-400 mt-2">75% collected so far</p>
        </div>
        <div className="bg-white p-8 rounded-3xl shadow-sm border border-blue-50">
          <p className="text-sm font-medium text-emerald-400">Total Collected</p>
          <h3 className="text-3xl font-bold text-emerald-600 mt-1">₹9.3L</h3>
          <p className="text-xs text-emerald-400 mt-2">+12% from last month</p>
        </div>
        <div className="bg-white p-8 rounded-3xl shadow-sm border border-blue-50">
          <p className="text-sm font-medium text-red-400">Outstanding</p>
          <h3 className="text-3xl font-bold text-red-600 mt-1">₹3.2L</h3>
          <p className="text-xs text-red-400 mt-2">42 students pending</p>
        </div>
      </div>

      <div className="bg-white p-6 rounded-3xl shadow-sm border border-blue-50 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-4 flex-1">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-blue-300 w-5 h-5" />
            <input 
              type="text" 
              placeholder="Search by student name..." 
              className="w-full pl-10 pr-4 py-2.5 bg-blue-50/50 rounded-xl outline-none text-sm"
            />
          </div>
          <div className="flex bg-blue-50 p-1 rounded-xl">
            {['All', 'Paid', 'Pending'].map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f as any)}
                className={cn(
                  "px-4 py-1.5 rounded-lg text-sm font-bold transition-all",
                  filter === f ? "bg-white text-blue-600 shadow-sm" : "text-blue-400 hover:text-blue-600"
                )}
              >
                {f}
              </button>
            ))}
          </div>
        </div>
        <button className="flex items-center gap-2 bg-blue-600 text-white px-6 py-2.5 rounded-xl font-bold shadow-lg shadow-blue-200 hover:bg-blue-700 transition-all">
          <Plus className="w-5 h-5" />
          Add Fee Record
        </button>
      </div>

      <div className="bg-white rounded-3xl shadow-sm border border-blue-50 overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-blue-50/50">
              <th className="px-6 py-4 text-sm font-bold text-blue-900">Student</th>
              <th className="px-6 py-4 text-sm font-bold text-blue-900">Fee Type</th>
              <th className="px-6 py-4 text-sm font-bold text-blue-900">Amount</th>
              <th className="px-6 py-4 text-sm font-bold text-blue-900">Due Date</th>
              <th className="px-6 py-4 text-sm font-bold text-blue-900">Status</th>
              <th className="px-6 py-4 text-sm font-bold text-blue-900 text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-blue-50">
            {mockFeeRecords.filter(r => filter === 'All' || r.status === filter).map((record) => {
              const student = mockStudents.find(s => s.id === record.studentId);
              return (
                <motion.tr 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  key={record.id} 
                  className="hover:bg-blue-50/30 transition-all"
                >
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 font-bold">
                        {student?.name.charAt(0)}
                      </div>
                      <div>
                        <p className="text-sm font-bold text-blue-900">{student?.name}</p>
                        <p className="text-xs text-blue-400">Roll: {student?.rollNo}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-blue-900 font-medium">Tuition Fee</td>
                  <td className="px-6 py-4 text-sm font-bold text-blue-900">₹{record.totalAmount.toLocaleString()}</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2 text-sm text-blue-400">
                      <Clock className="w-4 h-4" />
                      {record.dueDate}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={cn(
                      "px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1 w-fit",
                      record.status === 'Paid' ? "bg-emerald-50 text-emerald-600" : "bg-red-50 text-red-600"
                    )}>
                      {record.status === 'Paid' ? <CheckCircle2 className="w-3 h-3" /> : <AlertCircle className="w-3 h-3" />}
                      {record.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button className="p-2 text-blue-600 hover:bg-blue-50 rounded-xl transition-all">
                      <Download className="w-5 h-5" />
                    </button>
                  </td>
                </motion.tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};
