import React from 'react';
import { Search, Bell, Menu, User, ChevronDown } from 'lucide-react';
import Input from './Input';

const Topbar = () => {
    return (
        <header className="h-20 bg-white/80 backdrop-blur-md border-b border-slate-100 sticky top-0 z-40 px-8 flex items-center justify-between">
            <div className="flex items-center gap-4 lg:gap-8 flex-1">
                <button className="lg:hidden p-2 hover:bg-slate-100 rounded-xl">
                    <Menu size={20} />
                </button>

                <div className="w-full max-w-md hidden md:block">
                    <div className="relative group">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary-500 transition-colors" size={18} />
                        <input
                            type="text"
                            placeholder="Search courses, lessons, topics..."
                            className="w-full pl-11 pr-4 py-2.5 bg-slate-50 border-transparent focus:bg-white focus:ring-4 focus:ring-primary-500/10 focus:border-primary-500/30 rounded-2xl transition-all text-sm font-medium"
                        />
                    </div>
                </div>
            </div>

            <div className="flex items-center gap-2 lg:gap-6">
                <button className="p-2.5 relative text-slate-500 hover:bg-slate-100 hover:text-slate-900 rounded-xl transition-all">
                    <Bell size={20} />
                    <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-rose-500 rounded-full border-2 border-white"></span>
                </button>

                <div className="w-px h-8 bg-slate-100 mx-2 hidden sm:block"></div>

                <button className="flex items-center gap-3 p-1.5 pl-4 pr-3 hover:bg-slate-50 rounded-2xl border border-transparent hover:border-slate-100 transition-all group text-left">
                    <div className="hidden sm:block">
                        <p className="text-xs font-bold text-slate-900">Bhargavi</p>
                        <p className="text-[10px] font-medium text-slate-500">Premium Scholar</p>
                    </div>
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-500 to-primary-700 flex items-center justify-center text-white border-2 border-white shadow-lg shadow-primary-500/20 overflow-hidden ring-2 ring-slate-50">
                        <User size={20} />
                    </div>
                    <ChevronDown size={14} className="text-slate-400 group-hover:text-slate-900 transition-transform group-hover:rotate-180" />
                </button>
            </div>
        </header>
    );
};

export default Topbar;
