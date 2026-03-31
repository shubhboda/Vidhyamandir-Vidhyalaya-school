import React, { useState } from 'react';
import { Bell, Search, Plus, Trash2, Calendar, Megaphone, AlertTriangle, PartyPopper } from 'lucide-react';
import { mockNotifications } from '../../data/mockData';
import { motion } from 'framer-motion';
import { cn } from '../../lib/utils';

export const NotificationSystem: React.FC = () => {
  const [activeType, setActiveType] = useState<string>('All');

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white p-6 rounded-3xl shadow-sm border border-blue-50">
        <div>
          <h2 className="text-2xl font-bold text-blue-900">Notification Center</h2>
          <p className="text-blue-400 text-sm">Send updates, holiday notices, and alerts to parents</p>
        </div>
        <button className="flex items-center gap-2 bg-blue-600 text-white px-6 py-2.5 rounded-xl font-bold shadow-lg shadow-blue-200 hover:bg-blue-700 transition-all">
          <Plus className="w-5 h-5" />
          New Notification
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        <div className="lg:col-span-1 space-y-4">
          <div className="bg-white p-4 rounded-3xl shadow-sm border border-blue-50 space-y-1">
            {['All', 'holiday', 'exam', 'emergency'].map((type) => (
              <button
                key={type}
                onClick={() => setActiveType(type)}
                className={cn(
                  "w-full flex items-center justify-between px-4 py-3 rounded-xl transition-all font-bold text-sm",
                  activeType === type ? "bg-blue-600 text-white shadow-lg shadow-blue-200" : "text-blue-400 hover:bg-blue-50 hover:text-blue-600"
                )}
              >
                <div className="flex items-center gap-3">
                  {type === 'All' && <Megaphone className="w-4 h-4" />}
                  {type === 'holiday' && <PartyPopper className="w-4 h-4" />}
                  {type === 'exam' && <Calendar className="w-4 h-4" />}
                  {type === 'emergency' && <AlertTriangle className="w-4 h-4" />}
                  {type.charAt(0).toUpperCase() + type.slice(1)}
                </div>
                <span className={cn(
                  "px-2 py-0.5 rounded-lg text-[10px]",
                  activeType === type ? "bg-white/20" : "bg-blue-50"
                )}>
                  {type === 'All' ? mockNotifications.length : mockNotifications.filter(n => n.type === type).length}
                </span>
              </button>
            ))}
          </div>

          <div className="bg-blue-50 p-6 rounded-3xl border border-blue-100">
            <h4 className="font-bold text-blue-900 text-sm mb-2">Pro Tip</h4>
            <p className="text-xs text-blue-400 leading-relaxed">
              Notifications are sent instantly to the Parent Panel and via mobile push notifications.
            </p>
          </div>
        </div>

        <div className="lg:col-span-3 space-y-6">
          <div className="bg-white p-4 rounded-2xl shadow-sm border border-blue-50 flex items-center gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-blue-300 w-5 h-5" />
              <input 
                type="text" 
                placeholder="Search notifications..." 
                className="w-full pl-10 pr-4 py-2 bg-blue-50/50 rounded-xl outline-none text-sm"
              />
            </div>
          </div>

          <div className="space-y-4">
            {mockNotifications.filter(n => activeType === 'All' || n.type === activeType).map((notif, i) => (
              <motion.div 
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
                key={notif.id} 
                className="bg-white p-6 rounded-3xl shadow-sm border border-blue-50 flex items-start justify-between group hover:shadow-xl hover:shadow-blue-900/5 transition-all"
              >
                <div className="flex gap-6">
                  <div className={cn(
                    "w-14 h-14 rounded-2xl flex items-center justify-center shrink-0",
                    notif.type === 'holiday' && "bg-emerald-50 text-emerald-600",
                    notif.type === 'exam' && "bg-blue-50 text-blue-600",
                    notif.type === 'emergency' && "bg-red-50 text-red-600",
                  )}>
                    {notif.type === 'holiday' && <PartyPopper className="w-7 h-7" />}
                    {notif.type === 'exam' && <Calendar className="w-7 h-7" />}
                    {notif.type === 'emergency' && <AlertTriangle className="w-7 h-7" />}
                  </div>
                  <div className="space-y-1">
                    <div className="flex items-center gap-3">
                      <h3 className="font-bold text-blue-900">{notif.title}</h3>
                      <span className="text-[10px] font-bold text-blue-300 uppercase tracking-widest">{notif.createdAt}</span>
                    </div>
                    <p className="text-sm text-blue-400 leading-relaxed max-w-2xl">{notif.message}</p>
                    <div className="flex items-center gap-4 mt-4">
                      <span className="text-[10px] font-bold px-2 py-1 bg-blue-50 text-blue-600 rounded-lg">Sent to: All Parents</span>
                      <span className="text-[10px] font-bold px-2 py-1 bg-emerald-50 text-emerald-600 rounded-lg">Delivered</span>
                    </div>
                  </div>
                </div>
                <button className="p-2 text-blue-300 hover:text-red-500 hover:bg-red-50 rounded-xl transition-all opacity-0 group-hover:opacity-100">
                  <Trash2 className="w-5 h-5" />
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
