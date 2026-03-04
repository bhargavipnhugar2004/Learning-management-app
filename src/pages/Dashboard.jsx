import React from 'react';
import { motion } from 'framer-motion';
import {
    Users,
    BookOpen,
    Target,
    TrendingUp,
    Play,
    Clock,
    Star,
    ChevronRight,
    ArrowUpRight
} from 'lucide-react';
import Card from '../components/Card';
import Button from '../components/Button';

const Dashboard = () => {
    const stats = [
        { label: 'Courses in Progress', value: '12', icon: BookOpen, color: 'text-primary-600', bg: 'bg-primary-50', trend: '+2 this month' },
        { label: 'Completed Lessons', value: '48', icon: Target, color: 'text-emerald-600', bg: 'bg-emerald-50', trend: '+15% from last week' },
        { label: 'Learning Hours', value: '126', icon: Clock, color: 'text-amber-600', bg: 'bg-amber-50', trend: 'Top 5% of learners' },
        { label: 'Points Earned', value: '8,450', icon: Star, color: 'text-rose-600', bg: 'bg-rose-50', trend: 'New badge unlocked!' },
    ];

    const recentCourses = [
        { title: 'Advanced UX/UI Principles', instructor: 'Sarah Jenkins', progress: 75, students: 1240, rating: 4.9, thumb: '🎨' },
        { title: 'React Performance Patterns', instructor: 'David Chen', progress: 30, students: 850, rating: 4.8, thumb: '⚡' },
        { title: 'Graphic Design Masterclass', instructor: 'Elena Rodriguez', progress: 10, students: 2100, rating: 4.7, thumb: '📐' },
    ];

    return (
        <div className="space-y-10">
            {/* Welcome Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 bg-primary-600 rounded-[2rem] p-8 md:p-12 text-white relative overflow-hidden shadow-2xl shadow-primary-500/20">
                <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-96 h-96 bg-primary-500 rounded-full blur-3xl opacity-50"></div>
                <div className="relative z-10 space-y-4">
                    <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight">Welcome back, Bhargavi! 👋</h1>
                    <p className="text-primary-100 text-lg md:text-xl max-w-xl leading-relaxed">
                        You've completed <span className="font-bold text-white">85%</span> of your weekly goal. Keep going, you're doing great!
                    </p>
                    <div className="pt-4 flex flex-wrap gap-4">
                        <Button variant="secondary" className="bg-white text-primary-600 border-none px-8">
                            Continue Learning
                        </Button>
                        <Button variant="outline" className="border-white/30 text-white hover:bg-white/10 px-8">
                            View Schedule
                        </Button>
                    </div>
                </div>
                <div className="hidden lg:block relative z-10">
                    <div className="w-48 h-48 rounded-full bg-white/10 backdrop-blur-xl border border-white/20 flex items-center justify-center p-6 rotate-12">
                        <TrendingUp size={80} className="text-white opacity-80" />
                    </div>
                </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {stats.map((stat, idx) => (
                    <Card key={idx} className="p-6">
                        <div className="flex items-start justify-between mb-4">
                            <div className={`p-4 rounded-2xl ${stat.bg} ${stat.color}`}>
                                <stat.icon size={24} />
                            </div>
                            <div className="flex items-center gap-1 text-[10px] font-bold text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-full">
                                <TrendingUp size={12} />
                                <span>12%</span>
                            </div>
                        </div>
                        <h3 className="text-2xl font-extrabold text-slate-900 mb-1">{stat.value}</h3>
                        <p className="text-sm font-semibold text-slate-500 mb-3">{stat.label}</p>
                        <p className="text-[11px] font-medium text-slate-400">{stat.trend}</p>
                    </Card>
                ))}
            </div>

            {/* Main Content Area */}
            <div className="grid lg:grid-cols-3 gap-8">
                {/* Recent Courses */}
                <div className="lg:cols-span-2 space-y-6 lg:col-span-2">
                    <div className="flex items-center justify-between">
                        <h2 className="text-2xl font-bold font-primary text-slate-900">Recent Courses</h2>
                        <button className="text-primary-600 font-bold text-sm hover:underline flex items-center gap-1">
                            View all <ChevronRight size={16} />
                        </button>
                    </div>
                    <div className="grid gap-6">
                        {recentCourses.map((course, idx) => (
                            <Card key={idx} className="p-4 sm:p-6 flex flex-col sm:flex-row items-center gap-6">
                                <div className="w-full sm:w-32 h-32 rounded-2xl bg-slate-100 flex items-center justify-center text-5xl shrink-0">
                                    {course.thumb}
                                </div>
                                <div className="flex-1 space-y-4 w-full">
                                    <div className="flex items-start justify-between">
                                        <div>
                                            <h4 className="text-xl font-bold text-slate-900 mb-1">{course.title}</h4>
                                            <p className="text-sm text-slate-500 font-medium">Instructor: {course.instructor}</p>
                                        </div>
                                        <div className="flex items-center gap-1 bg-amber-50 text-amber-600 px-2 py-1 rounded-lg text-xs font-bold">
                                            <Star size={14} fill="currentColor" />
                                            <span>{course.rating}</span>
                                        </div>
                                    </div>

                                    <div className="space-y-2">
                                        <div className="flex items-center justify-between text-xs font-bold">
                                            <span className="text-slate-500 uppercase tracking-wider">Progress</span>
                                            <span className="text-primary-600">{course.progress}%</span>
                                        </div>
                                        <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                                            <motion.div
                                                initial={{ width: 0 }}
                                                animate={{ width: `${course.progress}%` }}
                                                transition={{ duration: 1, delay: 0.2 }}
                                                className="h-full bg-primary-500 rounded-full"
                                            ></motion.div>
                                        </div>
                                    </div>
                                </div>
                                <Button variant="ghost" className="p-3 rounded-xl bg-slate-50 hover:bg-primary-50 hover:text-primary-600 shrink-0">
                                    <Play size={20} fill="currentColor" />
                                </Button>
                            </Card>
                        ))}
                    </div>
                </div>

                {/* Sidebar Widgets */}
                <div className="space-y-8">
                    <Card className="p-6 bg-slate-900 text-white border-none overflow-hidden relative">
                        <div className="absolute top-0 right-0 w-32 h-32 bg-primary-500/20 rounded-full blur-3xl"></div>
                        <h3 className="text-xl font-bold mb-4 relative z-10">Study Statistics</h3>
                        <div className="space-y-6 relative z-10">
                            <div className="flex items-end gap-3 h-32">
                                {[40, 70, 45, 90, 65, 80, 50].map((h, i) => (
                                    <div key={i} className="flex-1 flex flex-col items-center gap-2">
                                        <motion.div
                                            initial={{ height: 0 }}
                                            animate={{ height: `${h}%` }}
                                            className={`w-full rounded-t-lg ${i === 3 ? 'bg-primary-500' : 'bg-white/10'}`}
                                        ></motion.div>
                                        <span className="text-[10px] text-slate-500 font-bold">M T W T F S S"[i]</span>
                                    </div>
                                ))}
                            </div>
                            <div className="pt-4 border-t border-white/5 flex items-center justify-between text-sm">
                                <span className="text-slate-400">Monthly Avg</span>
                                <span className="font-bold">4.2h / day</span>
                            </div>
                        </div>
                    </Card>

                    <Card className="p-6">
                        <h3 className="text-xl font-bold text-slate-900 mb-6 font-primary">Recommended Courses</h3>
                        <div className="space-y-5">
                            {[
                                { title: 'Data Science Bootcamp', category: 'Analytics', price: '$49' },
                                { title: 'Mastering Figma 2024', category: 'Design', price: '$29' },
                                { title: 'Python for Beginners', category: 'Coding', price: '$19' },
                            ].map((item, i) => (
                                <div key={i} className="group flex items-center justify-between p-3 -mx-3 rounded-2xl hover:bg-slate-50 transition-all cursor-pointer">
                                    <div className="flex items-center gap-4">
                                        <div className="w-12 h-12 rounded-xl bg-slate-100 flex items-center justify-center text-xl font-bold text-slate-400 group-hover:bg-primary-500 group-hover:text-white transition-all">
                                            {item.title[0]}
                                        </div>
                                        <div>
                                            <p className="text-sm font-bold text-slate-900 group-hover:text-primary-600 transition-colors">{item.title}</p>
                                            <p className="text-[11px] font-medium text-slate-400">{item.category}</p>
                                        </div>
                                    </div>
                                    <div className="p-2 rounded-lg bg-slate-50 group-hover:bg-white text-slate-400 group-hover:text-primary-600">
                                        <ArrowUpRight size={16} />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </Card>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
