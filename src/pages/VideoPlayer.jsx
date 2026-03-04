import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Play,
    Pause,
    SkipBack,
    SkipForward,
    Volume2,
    Maximize,
    CheckCircle2,
    Clock,
    FileText,
    MessageCircle,
    Menu,
    ChevronLeft,
    ChevronDown
} from 'lucide-react';
import { Link } from 'react-router-dom';
import Button from '../components/Button';
import Card from '../components/Card';

const VideoPlayer = () => {
    const [isPlaying, setIsPlaying] = useState(false);
    const [sidebarOpen, setSidebarOpen] = useState(true);

    const playlist = [
        { title: 'Welcome to the Course', duration: '05:24', completed: true, active: true },
        { title: 'User Experience Research', duration: '12:45', completed: true },
        { title: 'Creating User Personas', duration: '08:12', completed: false },
        { title: 'Information Architecture', duration: '15:30', completed: false },
        { title: 'Wireframing Basics', duration: '22:15', completed: false },
        { title: 'Design Patterns & Systems', duration: '18:40', completed: false },
    ];

    return (
        <div className="fixed inset-0 bg-slate-50 flex overflow-hidden z-[60]">
            {/* Main Content - Video Player Area */}
            <div className={`flex-1 flex flex-col min-w-0 transition-all duration-500 overflow-y-auto ${sidebarOpen ? 'mr-0' : 'mr-0'}`}>
                <header className="h-20 bg-white border-b border-slate-100 flex items-center justify-between px-8 sticky top-0 z-10">
                    <div className="flex items-center gap-6">
                        <Link to="/courses/1" className="p-3 bg-slate-100 rounded-2xl hover:bg-slate-200 transition-all text-slate-600">
                            <ChevronLeft size={24} />
                        </Link>
                        <div>
                            <h1 className="text-xl font-bold text-slate-900 line-clamp-1">Welcome to the Course: Foundations</h1>
                            <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mt-0.5">UI/UX Design Masterclass • Module 01</p>
                        </div>
                    </div>

                    <div className="flex items-center gap-4">
                        <Button variant="ghost" className="px-6 rounded-2xl h-12 bg-slate-50 hover:bg-slate-100 text-slate-600 font-bold">
                            Leave Feedback
                        </Button>
                        <Button className="px-10 h-12 rounded-2xl shadow-lg shadow-primary-500/20">
                            Mark Complete
                        </Button>
                        <button
                            onClick={() => setSidebarOpen(!sidebarOpen)}
                            className={`p-3 rounded-2xl transition-all ${sidebarOpen ? 'bg-primary-50 text-primary-600' : 'bg-slate-100 text-slate-600'}`}
                        >
                            <Menu size={24} />
                        </button>
                    </div>
                </header>

                <div className="p-8 max-w-6xl mx-auto w-full space-y-12">
                    {/* Video Mock */}
                    <div className="relative group">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.98 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className="aspect-video bg-slate-900 rounded-[2.5rem] overflow-hidden shadow-2xl relative flex items-center justify-center text-9xl group"
                        >
                            🎨
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex flex-col justify-end p-10 opacity-0 group-hover:opacity-100 transition-all duration-500">
                                <div className="flex items-center justify-between gap-10">
                                    <div className="flex-1 space-y-4">
                                        <div className="h-1.5 bg-white/20 rounded-full overflow-hidden w-full group/seek relative cursor-pointer">
                                            <div className="absolute inset-0 bg-primary-500 rounded-full w-[45%]"></div>
                                            <div className="absolute left-[45%] top-1/2 -translate-y-1/2 w-4 h-4 bg-white rounded-full shadow-lg opacity-0 group-hover/seek:opacity-100 transition-opacity"></div>
                                        </div>
                                        <div className="flex items-center justify-between text-white text-sm font-bold opacity-80 uppercase tracking-widest">
                                            <span>02:15</span>
                                            <span>05:24</span>
                                        </div>
                                    </div>
                                </div>

                                <div className="flex items-center justify-between mt-8">
                                    <div className="flex items-center gap-8">
                                        <button className="text-white hover:bg-white/10 p-2 rounded-xl transition-all"><SkipBack size={24} /></button>
                                        <button
                                            onClick={() => setIsPlaying(!isPlaying)}
                                            className="w-16 h-16 rounded-full bg-white text-slate-900 shadow-xl flex items-center justify-center hover:scale-110 transition-transform"
                                        >
                                            {isPlaying ? <Pause fill="currentColor" size={28} /> : <Play fill="currentColor" size={28} className="ml-1" />}
                                        </button>
                                        <button className="text-white hover:bg-white/10 p-2 rounded-xl transition-all"><SkipForward size={24} /></button>
                                        <div className="flex items-center gap-4 text-white">
                                            <Volume2 size={24} />
                                            <div className="w-24 h-1 bg-white/20 rounded-full">
                                                <div className="w-2/3 h-full bg-white rounded-full"></div>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-6 text-white">
                                        <span className="text-xs font-bold bg-white/10 px-3 py-1.5 rounded-lg border border-white/20 backdrop-blur-md">1.0x Speed</span>
                                        <button className="text-white hover:bg-white/10 p-2 rounded-xl transition-all"><Maximize size={24} /></button>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    </div>

                    {/* Lesson Details */}
                    <div className="grid lg:grid-cols-3 gap-12">
                        <div className="lg:col-span-2 space-y-8">
                            <div className="space-y-4">
                                <h2 className="text-3xl font-bold text-slate-900">Foundations of Modern Design</h2>
                                <div className="flex flex-wrap items-center gap-6">
                                    <div className="flex items-center gap-2 px-3 py-1.5 bg-emerald-50 text-emerald-600 rounded-xl text-xs font-bold">
                                        <CheckCircle2 size={16} /> Completed Task
                                    </div>
                                    <div className="flex items-center gap-2 text-slate-400 text-sm font-bold">
                                        <Clock size={16} /> Last updated March 2024
                                    </div>
                                </div>
                            </div>

                            <div className="flex gap-4 border-b border-slate-100 pb-1">
                                {['Overview', 'Resources', 'Discussions', 'Notes'].map((tab, i) => (
                                    <button
                                        key={i}
                                        className={`pb-4 px-2 text-sm font-bold transition-all relative ${i === 0 ? 'text-primary-600' : 'text-slate-400 hover:text-slate-900'}`}
                                    >
                                        {tab}
                                        {i === 0 && <motion.div layoutId="tab" className="absolute bottom-0 left-0 right-0 h-1 bg-primary-600 rounded-full" />}
                                    </button>
                                ))}
                            </div>

                            <div className="prose prose-slate max-w-none">
                                <p className="text-lg text-slate-600 leading-relaxed font-medium">
                                    In this lesson, we'll dive deep into the core principles of modern design. You'll learn how to approach visual hierarchy, color theory, and typography from a user-centered perspective. By the end of this module, you'll have a solid foundation for building complex design systems.
                                </p>
                                <div className="grid sm:grid-cols-2 gap-4 mt-8">
                                    <Card className="p-6 bg-slate-50 border-none group cursor-pointer hover:bg-primary-50 transition-colors">
                                        <div className="flex items-center gap-4">
                                            <div className="w-12 h-12 rounded-2xl bg-white flex items-center justify-center text-primary-500 shadow-sm transition-transform group-hover:scale-110">
                                                <FileText size={20} />
                                            </div>
                                            <div>
                                                <h4 className="font-bold text-slate-900">Cheat Sheet.pdf</h4>
                                                <p className="text-xs text-slate-400 font-bold uppercase tracking-widest mt-0.5">2.4 MB • PDF File</p>
                                            </div>
                                        </div>
                                    </Card>
                                    <Card className="p-6 bg-slate-50 border-none group cursor-pointer hover:bg-primary-50 transition-colors">
                                        <div className="flex items-center gap-4">
                                            <div className="w-12 h-12 rounded-2xl bg-white flex items-center justify-center text-primary-500 shadow-sm transition-transform group-hover:scale-110">
                                                <MessageCircle size={20} />
                                            </div>
                                            <div>
                                                <h4 className="font-bold text-slate-900">Community Links</h4>
                                                <p className="text-xs text-slate-400 font-bold uppercase tracking-widest mt-0.5">External Resource</p>
                                            </div>
                                        </div>
                                    </Card>
                                </div>
                            </div>
                        </div>

                        {/* In-lesson Sidebar */}
                        <div className="space-y-8">
                            <Card className="p-6 border-slate-100">
                                <h3 className="text-xl font-bold text-slate-900 mb-6 font-primary">Next in sequence</h3>
                                <div className="space-y-4">
                                    <div className="p-4 rounded-[1.5rem] bg-primary-50 border border-primary-100 group cursor-pointer">
                                        <div className="flex gap-4">
                                            <div className="w-12 h-12 rounded-xl bg-primary-500 flex items-center justify-center text-white shrink-0 shadow-lg shadow-primary-500/20">
                                                <Play size={20} fill="currentColor" />
                                            </div>
                                            <div>
                                                <h5 className="text-sm font-bold text-slate-900 mb-1">UX Research Methods</h5>
                                                <p className="text-[10px] font-bold text-primary-600 uppercase tracking-widest">Premium Content</p>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="p-4 rounded-[1.5rem] border border-slate-100 hover:border-slate-200 group cursor-pointer transition-all">
                                        <div className="flex gap-4">
                                            <div className="w-12 h-12 rounded-xl bg-slate-100 flex items-center justify-center text-slate-400 group-hover:bg-slate-200 shrink-0 transition-colors">
                                                <Play size={20} fill="currentColor" />
                                            </div>
                                            <div>
                                                <h5 className="text-sm font-bold text-slate-600 group-hover:text-slate-900 mb-1">Creating User Journeys</h5>
                                                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Module 01 • Lesson 03</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </Card>
                        </div>
                    </div>
                </div>
            </div>

            {/* Course Playlist Sidebar */}
            <AnimatePresence>
                {sidebarOpen && (
                    <motion.aside
                        initial={{ x: 400 }}
                        animate={{ x: 0 }}
                        exit={{ x: 400 }}
                        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                        className="w-[400px] bg-white border-l border-slate-100 h-full flex flex-col z-20"
                    >
                        <div className="p-8 border-b border-slate-100">
                            <div className="flex items-center justify-between mb-6">
                                <h3 className="text-2xl font-black text-slate-900">Course Index</h3>
                                <span className="text-xs font-bold text-primary-600 bg-primary-50 px-3 py-1.5 rounded-full border border-primary-100">14% Complete</span>
                            </div>
                            <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                                <div className="h-full bg-primary-500 w-[14%]"></div>
                            </div>
                        </div>

                        <div className="flex-1 overflow-y-auto p-4 custom-scrollbar">
                            <div className="space-y-8">
                                <div>
                                    <div className="flex items-center justify-between px-4 mb-4">
                                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Module 01 • Introduction</p>
                                        <ChevronDown size={16} className="text-slate-400" />
                                    </div>
                                    <div className="space-y-1">
                                        {playlist.map((lesson, i) => (
                                            <button
                                                key={i}
                                                className={`w-full flex items-center justify-between p-4 rounded-2xl transition-all group ${lesson.active ? 'bg-primary-50 text-primary-600 border border-primary-100 shadow-sm' : 'hover:bg-slate-50 text-slate-500 hover:text-slate-900 border border-transparent'}`}
                                            >
                                                <div className="flex items-center gap-4">
                                                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center transition-all ${lesson.active ? 'bg-primary-500 text-white' : lesson.completed ? 'bg-emerald-100 text-emerald-600' : 'bg-slate-100 text-slate-400 group-hover:bg-slate-200'}`}>
                                                        {lesson.completed ? <CheckCircle2 size={16} /> : <Play size={16} fill={lesson.active ? "white" : "none"} />}
                                                    </div>
                                                    <div className="text-left">
                                                        <p className="text-sm font-bold leading-tight">{lesson.title}</p>
                                                        <p className="text-[10px] font-bold uppercase tracking-widest mt-0.5 opacity-60">{lesson.duration}</p>
                                                    </div>
                                                </div>
                                                {lesson.active && <div className="w-1.5 h-1.5 bg-primary-500 rounded-full"></div>}
                                            </button>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </motion.aside>
                )}
            </AnimatePresence>
        </div>
    );
};

export default VideoPlayer;
