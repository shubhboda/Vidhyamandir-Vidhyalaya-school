import React from 'react';
import { GraduationCap, Search, Download, Plus, BarChart2, TrendingUp } from 'lucide-react';
import { mockStudents, mockMarks } from '../../data/mockData';
import { motion } from 'framer-motion';
import { cn } from '../../lib/utils';
import { ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from 'recharts';

const performanceData = [
  { subject: 'Math', A: 95, fullMark: 100 },
  { subject: 'Physics', A: 88, fullMark: 100 },
  { subject: 'Chemistry', A: 92, fullMark: 100 },
  { subject: 'Biology', A: 85, fullMark: 100 },
  { subject: 'English', A: 90, fullMark: 100 },
];

export const MarksResultSystem: React.FC = () => {
  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white p-6 rounded-3xl shadow-sm border border-blue-50">
        <div>
          <h2 className="text-2xl font-bold text-blue-900">Marks & Results</h2>
          <p className="text-blue-400 text-sm">Manage student performance and generate report cards</p>
        </div>
        <button className="flex items-center gap-2 bg-blue-600 text-white px-6 py-2.5 rounded-xl font-bold shadow-lg shadow-blue-200 hover:bg-blue-700 transition-all">
          <Plus className="w-5 h-5" />
          Enter Marks
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white p-4 rounded-2xl shadow-sm border border-blue-50 flex items-center gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-blue-300 w-5 h-5" />
              <input 
                type="text" 
                placeholder="Search student results..." 
                className="w-full pl-10 pr-4 py-2 bg-blue-50/50 rounded-xl outline-none text-sm"
              />
            </div>
            <select className="bg-blue-50 px-4 py-2 rounded-xl text-sm font-bold text-blue-900 outline-none border-none">
              <option>Final Term 2026</option>
              <option>Mid Term 2025</option>
            </select>
          </div>

          <div className="bg-white rounded-3xl shadow-sm border border-blue-50 overflow-hidden">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-blue-50/50">
                  <th className="px-6 py-4 text-sm font-bold text-blue-900">Student</th>
                  <th className="px-6 py-4 text-sm font-bold text-blue-900">Roll No</th>
                  <th className="px-6 py-4 text-sm font-bold text-blue-900">Avg. Marks</th>
                  <th className="px-6 py-4 text-sm font-bold text-blue-900">Grade</th>
                  <th className="px-6 py-4 text-sm font-bold text-blue-900 text-right">Report</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-blue-50">
                {mockStudents.map((student) => (
                  <motion.tr 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    key={student.id} 
                    className="hover:bg-blue-50/30 transition-all"
                  >
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 font-bold text-xs">
                          {student.name.charAt(0)}
                        </div>
                        <span className="text-sm font-medium text-blue-900">{student.name}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm font-bold text-blue-900">{student.rollNo}</td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <div className="flex-1 h-1.5 bg-blue-50 rounded-full w-24 overflow-hidden">
                          <div className="h-full bg-blue-600" style={{ width: '92%' }}></div>
                        </div>
                        <span className="text-xs font-bold text-blue-900">92%</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="px-3 py-1 bg-emerald-50 text-emerald-600 rounded-full text-xs font-bold">A+</span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <button className="p-2 text-blue-600 hover:bg-blue-50 rounded-xl transition-all">
                        <Download className="w-5 h-5" />
                      </button>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-white p-8 rounded-3xl shadow-sm border border-blue-50">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-bold text-blue-900">Performance Analytics</h3>
              <BarChart2 className="w-5 h-5 text-blue-300" />
            </div>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart cx="50%" cy="50%" outerRadius="80%" data={performanceData}>
                  <PolarGrid stroke="#E2E8F0" />
                  <PolarAngleAxis dataKey="subject" tick={{ fill: '#94A3B8', fontSize: 10 }} />
                  <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
                  <Radar
                    name="Student A"
                    dataKey="A"
                    stroke="#2563EB"
                    fill="#2563EB"
                    fillOpacity={0.5}
                  />
                </RadarChart>
              </ResponsiveContainer>
            </div>
            <div className="mt-6 space-y-4">
              <div className="flex items-center justify-between p-4 bg-blue-50 rounded-2xl">
                <div className="flex items-center gap-3">
                  <TrendingUp className="w-5 h-5 text-blue-600" />
                  <span className="text-sm font-bold text-blue-900">Class Average</span>
                </div>
                <span className="text-lg font-bold text-blue-600">84.5%</span>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-blue-600 to-indigo-700 p-8 rounded-3xl text-white shadow-xl shadow-blue-200">
            <h3 className="text-lg font-bold mb-2">Result Generation</h3>
            <p className="text-blue-100 text-sm mb-6">Auto-generate and publish results to parent panels.</p>
            <button className="w-full py-3 bg-white text-blue-600 rounded-2xl font-bold shadow-lg hover:bg-blue-50 transition-all">
              Generate All Results
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
