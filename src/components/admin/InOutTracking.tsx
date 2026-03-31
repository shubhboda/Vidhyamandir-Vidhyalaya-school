import React, { useState } from 'react';
import { Fingerprint, LogIn, LogOut, Search, Clock, MapPin } from 'lucide-react';
import { mockStudents, mockLogs } from '../../data/mockData';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '../../lib/utils';

export const InOutTracking: React.FC = () => {
  const [scanning, setScanning] = useState(false);
  const [lastScanned, setLastScanned] = useState<any>(null);

  const simulateScan = () => {
    setScanning(true);
    setTimeout(() => {
      const randomStudent = mockStudents[Math.floor(Math.random() * mockStudents.length)];
      setLastScanned(randomStudent);
      setScanning(false);
      setTimeout(() => setLastScanned(null), 3000);
    }, 1500);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      <div className="lg:col-span-1 space-y-6">
        <div className="bg-white p-8 rounded-3xl shadow-sm border border-blue-50 text-center space-y-6">
          <div className="w-20 h-20 bg-blue-600 rounded-2xl flex items-center justify-center mx-auto shadow-lg shadow-blue-200">
            <Fingerprint className="text-white w-10 h-10" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-blue-900">Biometric Scanner</h3>
            <p className="text-blue-400 text-sm">Simulate fingerprint/biometric data fetching</p>
          </div>
          
          <div className="relative aspect-square bg-blue-50 rounded-3xl border-2 border-dashed border-blue-200 flex items-center justify-center overflow-hidden">
            {scanning ? (
              <div className="relative w-full h-full flex items-center justify-center">
                <motion.div 
                  initial={{ opacity: 0.3, scale: 0.8 }}
                  animate={{ opacity: [0.3, 1, 0.3], scale: [0.8, 1.1, 0.8] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                  className="absolute inset-0 flex items-center justify-center"
                >
                  <Fingerprint className="text-blue-500 w-40 h-40 opacity-20" />
                </motion.div>
                
                {/* Scanning Grid Effect */}
                <div className="absolute inset-0 opacity-10 pointer-events-none">
                  <div className="w-full h-full grid grid-cols-8 grid-rows-8 gap-px bg-blue-200">
                    {Array.from({ length: 64 }).map((_, i) => (
                      <motion.div 
                        key={i}
                        animate={{ opacity: [0.2, 1, 0.2] }}
                        transition={{ duration: Math.random() * 2 + 1, repeat: Infinity }}
                        className="bg-blue-400"
                      />
                    ))}
                  </div>
                </div>

                <motion.div 
                  animate={{ top: ['0%', '100%', '0%'] }}
                  transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                  className="absolute left-0 right-0 h-1 bg-blue-500 shadow-[0_0_20px_rgba(37,99,235,0.8)] z-10"
                />
                
                <div className="flex flex-col items-center gap-4 z-20">
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                    className="w-24 h-24 border-4 border-t-blue-500 border-r-transparent border-b-blue-500 border-l-transparent rounded-full"
                  />
                  <p className="text-blue-600 font-black tracking-widest text-xs uppercase animate-pulse">
                    Analyzing Biometric Data...
                  </p>
                </div>
              </div>
            ) : (
              <button 
                onClick={simulateScan}
                className="group flex flex-col items-center gap-3"
              >
                <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center shadow-md group-hover:scale-110 transition-all border border-blue-50">
                  <Fingerprint className="text-blue-600 w-10 h-10" />
                </div>
                <span className="text-sm font-bold text-blue-600">Place Finger to Scan</span>
              </button>
            )}

            <AnimatePresence>
              {lastScanned && (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  className="absolute inset-4 bg-white rounded-2xl shadow-xl p-6 flex flex-col items-center justify-center text-center z-20 border border-blue-50"
                >
                  <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mb-4">
                    <LogIn className="w-8 h-8" />
                  </div>
                  <h4 className="font-bold text-blue-900">{lastScanned.name}</h4>
                  <p className="text-xs text-blue-400">Roll: {lastScanned.rollNo} | Class: {lastScanned.class}</p>
                  <div className="mt-4 px-4 py-1 bg-emerald-50 text-emerald-600 rounded-full text-xs font-bold">
                    ENTRY RECORDED
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        <div className="bg-blue-900 p-8 rounded-3xl text-white shadow-xl shadow-blue-200">
          <h3 className="text-lg font-bold mb-4">Real-time Status</h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-white/10 rounded-2xl border border-white/10">
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 bg-emerald-400 rounded-full animate-ping"></div>
                <span className="text-sm font-medium">Inside School</span>
              </div>
              <span className="text-xl font-bold">1,184</span>
            </div>
            <div className="flex items-center justify-between p-4 bg-white/10 rounded-2xl border border-white/10">
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 bg-red-400 rounded-full"></div>
                <span className="text-sm font-medium">Left School</span>
              </div>
              <span className="text-xl font-bold">56</span>
            </div>
          </div>
        </div>
      </div>

      <div className="lg:col-span-2 space-y-6">
        <div className="bg-white p-6 rounded-3xl shadow-sm border border-blue-50 flex items-center justify-between">
          <div className="flex items-center gap-4 flex-1">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-blue-300 w-5 h-5" />
              <input 
                type="text" 
                placeholder="Search logs..." 
                className="w-full pl-10 pr-4 py-2 bg-blue-50/50 rounded-xl outline-none text-sm"
              />
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button className="px-4 py-2 bg-blue-50 text-blue-600 rounded-xl text-sm font-bold">Today</button>
            <button className="px-4 py-2 text-blue-400 hover:bg-blue-50 rounded-xl text-sm font-bold">Yesterday</button>
          </div>
        </div>

        <div className="bg-white rounded-3xl shadow-sm border border-blue-50 overflow-hidden">
          <div className="p-6 border-b border-blue-50">
            <h3 className="text-lg font-bold text-blue-900">Activity Logs</h3>
          </div>
          <div className="divide-y divide-blue-50">
            {mockLogs.map((log, i) => {
              const student = mockStudents.find(s => s.id === log.studentId);
              return (
                <div key={log.id} className="p-6 flex items-center justify-between hover:bg-blue-50/30 transition-all">
                  <div className="flex items-center gap-4">
                    <div className={cn(
                      "w-12 h-12 rounded-2xl flex items-center justify-center",
                      log.status === 'Inside' ? "bg-emerald-50 text-emerald-600" : "bg-red-50 text-red-600"
                    )}>
                      {log.status === 'Inside' ? <LogIn className="w-6 h-6" /> : <LogOut className="w-6 h-6" />}
                    </div>
                    <div>
                      <p className="font-bold text-blue-900">{student?.name}</p>
                      <p className="text-xs text-blue-400">Roll No: {student?.rollNo} • Class: {student?.classId}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="flex items-center gap-2 text-blue-900 font-bold">
                      <Clock className="w-4 h-4 text-blue-300" />
                      {log.timeIn}
                    </div>
                    <div className="flex items-center gap-1 text-xs text-blue-400 mt-1">
                      <MapPin className="w-3 h-3" />
                      Main Gate
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
          <div className="p-6 bg-blue-50/50 text-center">
            <button className="text-sm font-bold text-blue-600 hover:underline">Load More Logs</button>
          </div>
        </div>
      </div>
    </div>
  );
};
