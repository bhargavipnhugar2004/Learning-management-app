import React from 'react';
import { motion } from 'framer-motion';
import {
    Users,
    BookOpen,
    DollarSign,
    BarChart3,
    Plus,
    Search,
    MoreVertical,
    Edit,
    Trash2,
    TrendingUp,
    ExternalLink,
    ChevronRight
} from 'lucide-react';
import Card from '../components/Card';
import Button from '../components/Button';

const AdminPanel = () => {
    const adminStats = [
        { label: 'Total Revenue', value: '$124,592', icon: DollarSign, color: 'text-emerald-600', bg: 'bg-emerald-50' },
        { label: 'Active Students', value: '45,210', icon: Users, color: 'text-primary-600', bg: 'bg-primary-50' },
        { label: 'Courses Published', value: '852', icon: BookOpen, color: 'text-amber-600', bg: 'bg-amber-50' },
        { label: 'Platform Growth', value: '+24.5%', icon: BarChart3, color: 'text-rose-600', bg: 'bg-rose-50' },
    ];

    const recentCourses = [
        { title: 'Python Bootcamp', category: 'Coding', status: 'Published', sales: '2.4k', revenue: '$48,000' },
        { title: 'Modern UI/UX', category: 'Design', status: 'Draft', sales: '0', revenue: '$0' },
        { title: 'SEO Masterclass', category: 'Marketing', status: 'Published', sales: '1.8k', revenue: '$22,500' },
        { title: 'Advanced React', category: 'Coding', status: 'Archived', sales: '5.2k', revenue: '$156,000' },
    ];

    return (
        <div className="space-y-10">
            {/* Admin Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div className="space-y-2">
                    <div className="flex items-center gap-2 text-primary-600 font-bold text-sm tracking-widest uppercase">
                        <span className="w-2 h-2 rounded-full bg-primary-600 animate-pulse"></span> Management Console
                    </div>
                    <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight">Admin Dashboard</h1>
                </div>

                <div className="flex items-center gap-4">
                    <Button variant="secondary" className="px-6 border-slate-200 font-bold">
                        Generate Report
                    </Button>
                    <Button className="px-8 font-bold shadow-xl shadow-primary-500/20">
                        <Plus size={20} className="mr-2" /> Add New Course
                    </Button>
                </div>
            </div>

            {/* Admin Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {adminStats.map((stat, idx) => (
                    <Card key={idx} className="p-6 relative overflow-hidden group">
                        <div className="absolute -right-4 -top-4 w-24 h-24 rounded-full bg-slate-50 group-hover:scale-110 transition-transform"></div>
                        <div className={`p-4 rounded-2xl ${stat.bg} ${stat.color} w-fit mb-6 relative z-10`}>
                            <stat.icon size={24} />
                        </div>
                        <div className="relative z-10">
                            <h3 className="text-3xl font-black text-slate-900 mb-1">{stat.value}</h3>
                            <p className="text-sm font-bold text-slate-400 uppercase tracking-widest">{stat.label}</p>
                        </div>
                    </Card>
                ))}
            </div>

            {/* Course Management Table */}
            <Card className="p-0 overflow-hidden shadow-xl shadow-slate-200/50" hover={false}>
                <div className="p-8 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
                    <h2 className="text-2xl font-bold text-slate-900">Manage Courses</h2>
                    <div className="relative w-64">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                        <input
                            type="text"
                            placeholder="Filter courses..."
                            className="w-full pl-11 pr-4 py-3 bg-slate-50 border-none focus:ring-2 focus:ring-primary-500/20 rounded-xl text-sm font-medium"
                        />
                    </div>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead>
                            <tr className="bg-slate-50/50 text-slate-400 text-xs font-black uppercase tracking-[0.15em] border-b border-slate-50">
                                <th className="px-8 py-5">Course Details</th>
                                <th className="px-8 py-5">Status</th>
                                <th className="px-8 py-5">Enrollment</th>
                                <th className="px-8 py-5">Revenue</th>
                                <th className="px-8 py-5 text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-50">
                            {recentCourses.map((course, idx) => (
                                <tr key={idx} className="hover:bg-slate-50/50 transition-colors group">
                                    <td className="px-8 py-6">
                                        <div>
                                            <p className="font-bold text-slate-900 text-lg mb-0.5 group-hover:text-primary-600 transition-colors cursor-pointer">{course.title}</p>
                                            <p className="text-sm font-medium text-slate-400">{course.category}</p>
                                        </div>
                                    </td>
                                    <td className="px-8 py-6">
                                        <span className={`px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-widest border ${course.status === 'Published' ? 'bg-emerald-50 text-emerald-600 border-emerald-100' :
                                                course.status === 'Draft' ? 'bg-amber-50 text-amber-600 border-amber-100' :
                                                    'bg-slate-100 text-slate-500 border-slate-200'
                                            }`}>
                                            {course.status}
                                        </span>
                                    </td>
                                    <td className="px-8 py-6">
                                        <div className="flex items-center gap-2">
                                            <Users size={16} className="text-slate-300" />
                                            <span className="font-bold text-slate-700">{course.sales} students</span>
                                        </div>
                                    </td>
                                    <td className="px-8 py-6 font-black text-slate-900">{course.revenue}</td>
                                    <td className="px-8 py-6 text-right">
                                        <div className="flex items-center justify-end gap-3 opacity-0 group-hover:opacity-100 transition-opacity">
                                            <button className="p-2 hover:bg-white hover:shadow-md rounded-xl text-slate-400 hover:text-primary-600 transition-all">
                                                <Edit size={18} />
                                            </button>
                                            <button className="p-2 hover:bg-white hover:shadow-md rounded-xl text-slate-400 hover:text-rose-600 transition-all">
                                                <Trash2 size={18} />
                                            </button>
                                            <button className="p-2 hover:bg-white hover:shadow-md rounded-xl text-slate-400 hover:text-slate-900 transition-all">
                                                <MoreVertical size={18} />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                <div className="p-6 bg-slate-50/50 border-t border-slate-50 text-center">
                    <button className="text-sm font-bold text-primary-600 hover:underline flex items-center gap-2 mx-auto">
                        View All Courses <ChevronRight size={16} />
                    </button>
                </div>
            </Card>

            {/* User Activity & Growth */}
            <div className="grid lg:grid-cols-2 gap-8">
                <Card className="p-8">
                    <div className="flex items-center justify-between mb-8">
                        <h3 className="text-xl font-bold text-slate-900">Revenue Growth</h3>
                        <div className="flex items-center gap-2 text-emerald-600 font-bold text-sm">
                            <TrendingUp size={16} /> +12.5%
                        </div>
                    </div>
                    <div className="h-48 flex items-end gap-2 px-2">
                        {[40, 55, 45, 75, 60, 90, 85, 95, 80, 100].map((h, i) => (
                            <motion.div
                                key={i}
                                initial={{ height: 0 }}
                                animate={{ height: `${h}%` }}
                                className={`flex-1 rounded-t-lg transition-colors ${i === 8 ? 'bg-primary-500' : 'bg-primary-50 hover:bg-primary-100'}`}
                            ></motion.div>
                        ))}
                    </div>
                </Card>

                <Card className="p-8 bg-slate-900 text-white border-none relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-primary-600/20 rounded-full blur-[100px]"></div>
                    <div className="relative z-10 flex flex-col h-full">
                        <h3 className="text-xl font-bold mb-2">Technical Health</h3>
                        <p className="text-slate-400 text-sm mb-8">Platform performance is optimal</p>

                        <div className="space-y-6 mt-auto">
                            <div className="space-y-2">
                                <div className="flex justify-between text-xs font-bold uppercase tracking-widest text-slate-500">
                                    <span>Server Load</span>
                                    <span className="text-emerald-400">Stable</span>
                                </div>
                                <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                                    <div className="h-full bg-emerald-500 w-[24%]"></div>
                                </div>
                            </div>
                            <div className="space-y-2">
                                <div className="flex justify-between text-xs font-bold uppercase tracking-widest text-slate-500">
                                    <span>CDN Usage</span>
                                    <span className="text-primary-400">421 GB</span>
                                </div>
                                <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                                    <div className="h-full bg-primary-500 w-[65%]"></div>
                                </div>
                            </div>
                        </div>
                        <Button variant="secondary" className="mt-8 bg-white/10 border-white/10 text-white hover:bg-white/20">
                            View Logs <ExternalLink size={16} className="ml-2" />
                        </Button>
                    </div>
                </Card>
            </div>
        </div>
    );
};

export default AdminPanel;
