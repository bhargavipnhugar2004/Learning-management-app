import React from 'react';
import { motion } from 'framer-motion';
import {
    LayoutDashboard,
    BookOpen,
    Video,
    GraduationCap,
    Settings,
    LogOut,
    ChevronRight,
    ShieldCheck,
    Search
} from 'lucide-react';
import { NavLink } from 'react-router-dom';

const Sidebar = () => {
    const menuItems = [
        { icon: LayoutDashboard, label: 'Dashboard', path: '/' },
        { icon: BookOpen, label: 'My Courses', path: '/courses' },
        { icon: GraduationCap, label: 'Quizzes', path: '/quizzes' },
        { icon: Video, label: 'Learning Lab', path: '/lab' },
        { icon: ShieldCheck, label: 'Admin Panel', path: '/admin' },
        { icon: Settings, label: 'Settings', path: '/settings' },
    ];

    return (
        <div className="w-72 min-h-screen bg-white border-r border-slate-100 flex flex-col p-6 sticky top-0 overflow-y-auto">
            <div className="flex items-center gap-3 mb-10 px-2">
                <div className="p-2.5 bg-primary-600 rounded-xl text-white shadow-lg shadow-primary-500/20">
                    <BookOpen size={24} />
                </div>
                <span className="text-xl font-bold tracking-tight text-slate-900">Antigravity</span>
            </div>

            <div className="flex-1 space-y-2">
                <div className="px-2 mb-4">
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Main Menu</p>
                </div>
                {menuItems.map((item) => (
                    <NavLink
                        key={item.path}
                        to={item.path}
                        className={({ isActive }) => `
              flex items-center justify-between px-4 py-3.5 rounded-2xl transition-all duration-200 group
              ${isActive
                                ? 'bg-primary-50 text-primary-600 shadow-sm'
                                : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'}
            `}
                    >
                        <div className="flex items-center gap-3.5">
                            <item.icon size={20} className="transition-all" />
                            <span className="font-semibold text-[15px]">{item.label}</span>
                        </div>
                        <ChevronRight size={16} className="opacity-0 group-hover:opacity-100 transition-all -translate-x-2 group-hover:translate-x-0" />
                    </NavLink>
                ))}
            </div>

            <div className="pt-8 mt-8 border-t border-slate-50 space-y-4">
                <div className="bg-slate-900 rounded-2xl p-5 relative overflow-hidden">
                    <div className="absolute -top-4 -right-4 w-20 h-20 bg-primary-500/10 rounded-full blur-2xl"></div>
                    <p className="text-white font-bold text-sm mb-1 relative z-10">Pro Version</p>
                    <p className="text-slate-400 text-xs mb-4 relative z-10 leading-relaxed">Unlock advanced features and unlimited courses.</p>
                    <button className="w-full py-2.5 bg-white text-slate-900 text-xs font-bold rounded-xl hover:bg-slate-50 transition-colors relative z-10">
                        Upgrade Now
                    </button>
                </div>

                <button className="flex items-center gap-3.5 px-4 py-3.5 w-full text-rose-500 hover:bg-rose-50 rounded-2xl transition-all font-semibold">
                    <LogOut size={20} />
                    <span>Logout</span>
                </button>
            </div>
        </div>
    );
};

export default Sidebar;
