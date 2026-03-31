import React, { useState } from 'react';
import { Sidebar } from './components/layout/Sidebar';
import { Navbar } from './components/layout/Navbar';
import { AdminDashboard } from './components/admin/AdminDashboard';
import { AttendanceSystem } from './components/admin/AttendanceSystem';
import { InOutTracking } from './components/admin/InOutTracking';
import { FeeManagement } from './components/admin/FeeManagement';
import { MarksResultSystem } from './components/admin/MarksResultSystem';
import { NotificationSystem } from './components/admin/NotificationSystem';
import { TeacherManagement } from './components/admin/TeacherManagement';
import { StudentManagement } from './components/admin/StudentManagement';
import { ParentDashboard } from './components/parent/ParentDashboard';
import { TeacherDashboard } from './components/teacher/TeacherDashboard';
import { Role } from './types';
import { motion, AnimatePresence } from 'framer-motion';
import { UserCircle, ShieldCheck, GraduationCap } from 'lucide-react';
import { cn } from './lib/utils';
import { Toaster, toast } from 'sonner';

export default function App() {
  const [role, setRole] = useState<Role>('admin');
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const handleLogin = () => {
    setIsLoggedIn(true);
    toast.success(`Welcome back, ${role.charAt(0).toUpperCase() + role.slice(1)}!`, {
      description: 'You have successfully signed in to the portal.',
    });
  };

  const renderAdminContent = () => {
    switch (activeTab) {
      case 'dashboard': return <AdminDashboard />;
      case 'attendance': return <AttendanceSystem />;
      case 'tracking': return <InOutTracking />;
      case 'fees': return <FeeManagement />;
      case 'marks': return <MarksResultSystem />;
      case 'notifications': return <NotificationSystem />;
      case 'teachers': return <TeacherManagement />;
      case 'students': return <StudentManagement />;
      default: return <AdminDashboard />;
    }
  };

  const renderParentContent = () => {
    switch (activeTab) {
      case 'dashboard': return <ParentDashboard />;
      case 'attendance': return <AttendanceSystem />; // Reusing for demo
      case 'tracking': return <InOutTracking />; // Reusing for demo
      case 'fees': return <FeeManagement />; // Reusing for demo
      case 'marks': return <MarksResultSystem />; // Reusing for demo
      case 'notifications': return <NotificationSystem />; // Reusing for demo
      default: return <ParentDashboard />;
    }
  };

  const renderTeacherContent = () => {
    switch (activeTab) {
      case 'dashboard': return <TeacherDashboard />;
      case 'attendance': return <AttendanceSystem />; // Reusing for demo
      case 'tracking': return <InOutTracking />; // Reusing for demo
      case 'marks': return <MarksResultSystem />; // Reusing for demo
      case 'notifications': return <NotificationSystem />; // Reusing for demo
      default: return <TeacherDashboard />;
    }
  };

  const renderContent = () => {
    if (role === 'admin') return renderAdminContent();
    if (role === 'parent') return renderParentContent();
    if (role === 'teacher') return renderTeacherContent();
    return <AdminDashboard />;
  };

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen flex flex-col lg:flex-row bg-white font-sans overflow-hidden">
        <Toaster position="top-right" richColors />
        {/* Left Side: School Image Section */}
        <div className="flex w-full lg:w-[60%] h-[35vh] lg:h-auto relative overflow-hidden bg-slate-100">
          <motion.div 
            initial={{ scale: 1.05, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1.2 }}
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: 'url("/school-pic.webp")' }}
          />
          {/* Subtle gradient overlay for text readability */}
          <div className="absolute inset-0 bg-gradient-to-t from-blue-900/80 via-blue-900/20 to-transparent lg:from-blue-900/60 lg:via-transparent lg:to-transparent"></div>
          
          <div className="relative z-10 p-8 lg:p-20 flex flex-col justify-end h-full">
            <motion.div
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="space-y-1"
            >
              <h2 className="text-4xl lg:text-6xl font-black text-white tracking-tight drop-shadow-xl">
                Vidhya Mandir
              </h2>
              <h3 className="text-4xl lg:text-6xl font-black text-blue-400 tracking-tight drop-shadow-xl">
                Digital Portal
              </h3>
              <div className="w-16 lg:w-24 h-1.5 lg:h-2 bg-blue-600 mt-4 lg:mt-6 rounded-full shadow-lg"></div>
            </motion.div>
          </div>
        </div>

        {/* Right Side: Login Form Section */}
        <div className="w-full lg:w-[40%] flex items-center justify-center p-6 sm:p-16 bg-white relative overflow-hidden flex-1">
          {/* Animated Background Elements */}
          <div className="absolute inset-0 pointer-events-none">
            <motion.div 
              animate={{ 
                y: [0, -20, 0],
                rotate: [0, 10, 0]
              }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute top-[10%] right-[10%] w-32 h-32 bg-blue-50 rounded-full blur-3xl opacity-60"
            />
            <motion.div 
              animate={{ 
                y: [0, 30, 0],
                rotate: [0, -15, 0]
              }}
              transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
              className="absolute bottom-[20%] left-[5%] w-48 h-48 bg-indigo-50 rounded-full blur-3xl opacity-40"
            />
          </div>

          <div className="absolute top-0 right-0 p-10 hidden sm:block">
            <div className="flex items-center gap-2 text-slate-400 font-bold text-[10px] uppercase tracking-[0.2em]">
              <span className="w-2 h-2 bg-green-500 rounded-full shadow-[0_0_8px_rgba(34,197,94,0.6)]"></span>
              System Online
            </div>
          </div>

          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="w-full max-w-md space-y-12"
          >
            <div className="space-y-4">
              <div className="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center shadow-2xl shadow-blue-200">
                <ShieldCheck className="text-white w-9 h-9" />
              </div>
              <div className="space-y-1">
                <h1 className="text-4xl font-black text-slate-900 tracking-tight">Welcome Back</h1>
                <p className="text-slate-500 font-medium text-lg">Please enter your details to sign in.</p>
              </div>
            </div>

            <div className="space-y-8">
              {/* Role Selection Toggle */}
              <div className="p-1.5 bg-slate-100 rounded-2xl flex gap-1 border border-slate-200/50">
                <button 
                  onClick={() => setRole('admin')}
                  className={cn(
                    "flex-1 py-3.5 rounded-xl text-sm font-bold transition-all duration-300",
                    role === 'admin' ? "bg-white text-blue-600 shadow-md ring-1 ring-slate-200/50" : "text-slate-500 hover:text-slate-700"
                  )}
                >
                  Admin
                </button>
                <button 
                  onClick={() => setRole('teacher')}
                  className={cn(
                    "flex-1 py-3.5 rounded-xl text-sm font-bold transition-all duration-300",
                    role === 'teacher' ? "bg-white text-blue-600 shadow-md ring-1 ring-slate-200/50" : "text-slate-500 hover:text-slate-700"
                  )}
                >
                  Teacher
                </button>
                <button 
                  onClick={() => setRole('parent')}
                  className={cn(
                    "flex-1 py-3.5 rounded-xl text-sm font-bold transition-all duration-300",
                    role === 'parent' ? "bg-white text-blue-600 shadow-md ring-1 ring-slate-200/50" : "text-slate-500 hover:text-slate-700"
                  )}
                >
                  Parent
                </button>
              </div>

              {/* Form Fields */}
              <div className="space-y-6">
                <div className="space-y-2.5">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.15em] ml-1">Username</label>
                  <input 
                    type="text" 
                    placeholder="shubhboda@gmail.com"
                    className="w-full px-6 py-4.5 bg-slate-50 border border-slate-200 rounded-2xl outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/5 transition-all text-sm font-semibold text-slate-700 placeholder:text-slate-300"
                  />
                </div>

                <div className="space-y-2.5">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.15em] ml-1">Password</label>
                  <input 
                    type="password" 
                    placeholder="••••••••"
                    className="w-full px-6 py-4.5 bg-slate-50 border border-slate-200 rounded-2xl outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/5 transition-all text-sm font-semibold text-slate-700 placeholder:text-slate-300"
                  />
                </div>

                <div className="flex items-center justify-between px-1">
                  <label className="flex items-center gap-2.5 cursor-pointer group">
                    <div className="relative flex items-center">
                      <input type="checkbox" className="w-4.5 h-4.5 accent-blue-600 rounded-lg border-slate-300 cursor-pointer" />
                    </div>
                    <span className="text-xs font-bold text-slate-500 group-hover:text-slate-700 transition-colors">Show Password</span>
                  </label>
                  <button className="text-xs font-bold text-blue-600 hover:text-blue-700 transition-colors">Forgot Password?</button>
                </div>
              </div>

              <div className="space-y-4 pt-2">
                <button 
                  onClick={handleLogin}
                  className="w-full py-4.5 bg-blue-600 text-white rounded-2xl font-bold shadow-2xl shadow-blue-200 hover:bg-blue-700 hover:-translate-y-0.5 transition-all active:scale-[0.98] text-base"
                >
                  Sign In to Portal
                </button>

                <button className="w-full py-4.5 bg-white border-2 border-slate-100 text-slate-600 rounded-2xl font-bold hover:bg-slate-50 transition-all flex items-center justify-center gap-3 text-sm">
                  <img src="https://www.google.com/favicon.ico" alt="Google" className="w-5 h-5" />
                  Continue with Google
                </button>
              </div>
            </div>

            <div className="pt-4 text-center space-y-4">
              <div className="inline-block px-4 py-2 bg-blue-50 rounded-xl border border-blue-100">
                <p className="text-[10px] text-blue-600 font-bold uppercase tracking-wider">
                  Demo Access: Use any username & password
                </p>
              </div>
              <p className="text-[10px] text-slate-300 font-black uppercase tracking-[0.3em]">
                Secure MIS Gateway • v2.0
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-screen bg-slate-50 font-sans overflow-hidden">
      <Sidebar 
        role={role} 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        onLogout={() => setIsLoggedIn(false)}
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
      />
      
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <Navbar role={role} onMenuClick={() => setIsSidebarOpen(true)} />
        
        <main className="flex-1 overflow-y-auto p-4 sm:p-8">
          <div className="max-w-7xl mx-auto">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
              >
                {renderContent()}
              </motion.div>
            </AnimatePresence>
          </div>
        </main>
      </div>

      {/* Role Switcher for Demo */}
      <div className="fixed bottom-6 right-6 z-50">
        <button 
          onClick={() => {
            const roles: Role[] = ['admin', 'teacher', 'parent'];
            const currentIndex = roles.indexOf(role);
            const nextIndex = (currentIndex + 1) % roles.length;
            setRole(roles[nextIndex]);
            setActiveTab('dashboard');
          }}
          className="bg-white border border-blue-100 text-blue-600 px-4 py-2 rounded-full shadow-xl font-bold text-xs hover:bg-blue-50 transition-all flex items-center gap-2"
        >
          <UserCircle className="w-4 h-4" />
          Switch to {role === 'admin' ? 'Teacher' : role === 'teacher' ? 'Parent' : 'Admin'} View
        </button>
      </div>
    </div>
  );
}
