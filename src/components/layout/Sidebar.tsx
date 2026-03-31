import React from 'react';
import { 
  LayoutDashboard, 
  Users, 
  UserCheck, 
  Clock, 
  CreditCard, 
  FileText, 
  GraduationCap, 
  Bell, 
  LogOut,
  ChevronRight
} from 'lucide-react';
import { cn } from '../../lib/utils';
import { Role } from '../../types';
import { motion, AnimatePresence } from 'framer-motion';

interface SidebarProps {
  role: Role;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onLogout: () => void;
  isOpen: boolean;
  onClose: () => void;
}

const adminLinks = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'students', label: 'Students', icon: Users },
  { id: 'teachers', label: 'Teachers', icon: UserCheck },
  { id: 'attendance', label: 'Attendance', icon: Clock },
  { id: 'tracking', label: 'In-Out Tracking', icon: Clock },
  { id: 'fees', label: 'Fee Management', icon: CreditCard },
  { id: 'marks', label: 'Marks & Results', icon: GraduationCap },
  { id: 'notifications', label: 'Notifications', icon: Bell },
];

const parentLinks = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'attendance', label: 'Attendance', icon: Clock },
  { id: 'tracking', label: 'In-Out Status', icon: Clock },
  { id: 'fees', label: 'Fees & Payments', icon: CreditCard },
  { id: 'marks', label: 'Results', icon: GraduationCap },
  { id: 'notifications', label: 'Notifications', icon: Bell },
];

const teacherLinks = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'attendance', label: 'Mark Attendance', icon: Clock },
  { id: 'tracking', label: 'Student Tracking', icon: Clock },
  { id: 'marks', label: 'Enter Marks', icon: GraduationCap },
  { id: 'notifications', label: 'Notifications', icon: Bell },
];

export const Sidebar: React.FC<SidebarProps> = ({ role, activeTab, setActiveTab, onLogout, isOpen, onClose }) => {
  const getLinks = () => {
    if (role === 'admin') return adminLinks;
    if (role === 'teacher') return teacherLinks;
    return parentLinks;
  };

  const links = getLinks();

  return (
    <>
      {/* Mobile Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-blue-900/40 backdrop-blur-sm z-40 lg:hidden"
          />
        )}
      </AnimatePresence>

      <div className={cn(
        "fixed lg:static inset-y-0 left-0 w-64 bg-white h-screen border-r border-blue-50 flex flex-col shadow-xl shadow-blue-900/5 z-50 transition-transform duration-300 transform lg:translate-x-0",
        isOpen ? "translate-x-0" : "-translate-x-full"
      )}>
        <div className="p-6 flex items-center gap-3">
          <motion.div 
            whileHover={{ rotate: 15, scale: 1.1 }}
            className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-200"
          >
            <GraduationCap className="text-white w-6 h-6" />
          </motion.div>
          <h1 className="text-xl font-bold text-blue-900 tracking-tight">EduPulse</h1>
        </div>

        <nav className="flex-1 px-4 py-4 space-y-1 overflow-y-auto">
          {links.map((link, i) => (
            <motion.button
              key={link.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.05 }}
              whileHover={{ x: 5 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => {
                setActiveTab(link.id);
                onClose();
              }}
              className={cn(
                "w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group relative overflow-hidden",
                activeTab === link.id 
                  ? "bg-blue-600 text-white shadow-lg shadow-blue-200" 
                  : "text-blue-400 hover:bg-blue-50 hover:text-blue-600"
              )}
            >
              {activeTab === link.id && (
                <motion.div 
                  layoutId="activeTab"
                  className="absolute inset-0 bg-blue-600 -z-10"
                  transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                />
              )}
              <link.icon className={cn("w-5 h-5", activeTab === link.id ? "text-white" : "text-blue-400 group-hover:text-blue-600")} />
              <span className="font-medium">{link.label}</span>
              {activeTab === link.id && <ChevronRight className="ml-auto w-4 h-4" />}
            </motion.button>
          ))}
        </nav>

        <div className="p-4 border-t border-blue-50">
          <motion.button 
            whileHover={{ x: 5 }}
            whileTap={{ scale: 0.98 }}
            onClick={onLogout}
            className="w-full flex items-center gap-3 px-4 py-3 text-red-400 hover:bg-red-50 hover:text-red-600 rounded-xl transition-all"
          >
            <LogOut className="w-5 h-5" />
            <span className="font-medium">Logout</span>
          </motion.button>
        </div>
      </div>
    </>
  );
};
