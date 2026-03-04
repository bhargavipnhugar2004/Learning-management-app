import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Search,
    Filter,
    Star,
    Users,
    Clock,
    LayoutGrid,
    List,
    ChevronRight,
    ArrowRight
} from 'lucide-react';
import Card from '../components/Card';
import Button from '../components/Button';
import Input from '../components/Input';

const CourseListing = () => {
    const categories = ['All Courses', 'Design', 'Development', 'Business', 'Marketing', 'Photography'];

    const courses = [
        { id: 1, title: 'Mastering UI/UX Design Fundamentals', category: 'Design', students: '12.4k', rating: 4.9, price: '$89.99', instructor: 'Sarah Jenkins', thumb: '🎨', level: 'Beginner' },
        { id: 2, title: 'React & Next.js Advanced Patterns', category: 'Development', students: '8.2k', rating: 4.8, price: '$129.99', instructor: 'David Chen', thumb: '⚡', level: 'Advanced' },
        { id: 3, title: 'Digital Marketing Strategy 2024', category: 'Marketing', students: '5.1k', rating: 4.7, price: '$59.99', instructor: 'Marcus Vane', thumb: '📈', level: 'Intermediate' },
        { id: 4, title: 'Professional Portrait Photography', category: 'Photography', students: '3.8k', rating: 4.9, price: '$74.99', instructor: 'Elena Rodriguez', thumb: '📸', level: 'Intermediate' },
        { id: 5, title: 'Business Management Masterclass', category: 'Business', students: '9.3k', rating: 4.6, price: '$149.99', instructor: 'Robert Kiyosaki', thumb: '👔', level: 'All Levels' },
        { id: 6, title: 'Data Science with Python & R', category: 'Development', students: '15.2k', rating: 4.8, price: '$99.99', instructor: 'Dr. Angela Yu', thumb: '📊', level: 'Intermediate' },
    ];

    return (
        <div className="space-y-10">
            {/* Header & Filters */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                <div className="space-y-2">
                    <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight">Explore Courses</h1>
                    <p className="text-slate-500 font-medium tracking-wide">Over 5,000 premium courses taught by industry experts.</p>
                </div>

                <div className="flex flex-wrap items-center gap-4">
                    <div className="flex bg-white p-1 rounded-2xl border border-slate-100 shadow-sm">
                        <button className="p-2.5 rounded-xl bg-primary-500 text-white shadow-lg shadow-primary-500/20">
                            <LayoutGrid size={20} />
                        </button>
                        <button className="p-2.5 rounded-xl text-slate-400 hover:text-slate-600 transition-colors">
                            <List size={20} />
                        </button>
                    </div>
                    <Button variant="outline" className="px-6 border-slate-200 text-slate-600 h-[52px]">
                        <Filter size={18} /> Filters
                    </Button>
                    <Button className="px-8 h-[52px]">New Courses</Button>
                </div>
            </div>

            {/* Category Pills */}
            <div className="flex items-center gap-3 overflow-x-auto pb-4 no-scrollbar">
                {categories.map((cat, i) => (
                    <button
                        key={i}
                        className={`
              whitespace-nowrap px-6 py-3 rounded-2xl font-bold text-sm transition-all duration-200
              ${i === 0
                                ? 'bg-primary-600 text-white shadow-xl shadow-primary-500/20'
                                : 'bg-white text-slate-600 border border-slate-100 hover:border-primary-200 hover:text-primary-600 shadow-sm'}
            `}
                    >
                        {cat}
                    </button>
                ))}
            </div>

            {/* Course Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                <AnimatePresence>
                    {courses.map((course, idx) => (
                        <motion.div
                            layout
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.3, delay: idx * 0.05 }}
                            key={course.id}
                        >
                            <Card className="group p-0 overflow-hidden flex flex-col h-full hover:shadow-2xl hover:shadow-slate-200/50 transition-all duration-500" hover={false}>
                                <div className="relative h-56 bg-slate-100 flex items-center justify-center text-7xl transition-all group-hover:scale-105 duration-500">
                                    {course.thumb}
                                    <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-md px-4 py-1.5 rounded-full text-[11px] font-extrabold text-primary-600 shadow-sm border border-primary-100">
                                        {course.category}
                                    </div>
                                    <div className="absolute top-4 right-4 bg-slate-900/10 backdrop-blur-md p-2 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity">
                                        <Star className="text-amber-400" size={18} fill="currentColor" />
                                    </div>
                                </div>

                                <div className="p-6 flex flex-col flex-1 space-y-4">
                                    <div className="space-y-2">
                                        <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-widest text-slate-400">
                                            <span>{course.level}</span>
                                            <div className="flex items-center gap-1 text-amber-500">
                                                <Star size={12} fill="currentColor" />
                                                <span>{course.rating}</span>
                                            </div>
                                        </div>
                                        <h3 className="text-xl font-bold text-slate-900 leading-snug group-hover:text-primary-600 transition-colors">
                                            {course.title}
                                        </h3>
                                        <p className="text-sm text-slate-500 font-medium">by {course.instructor}</p>
                                    </div>

                                    <div className="flex items-center gap-4 text-xs font-semibold text-slate-500 pt-2">
                                        <div className="flex items-center gap-1.5 bg-slate-50 px-3 py-1.5 rounded-lg border border-slate-100">
                                            <Users size={14} className="text-primary-500" />
                                            <span>{course.students}</span>
                                        </div>
                                        <div className="flex items-center gap-1.5 bg-slate-50 px-3 py-1.5 rounded-lg border border-slate-100">
                                            <Star size={14} className="text-amber-500" />
                                            <span>42 lessons</span>
                                        </div>
                                    </div>

                                    <div className="pt-4 border-t border-slate-50 mt-auto flex items-center justify-between">
                                        <span className="text-2xl font-black text-slate-900">{course.price}</span>
                                        <Button variant="primary" className="p-3.5 rounded-xl">
                                            <ArrowRight size={20} />
                                        </Button>
                                    </div>
                                </div>
                            </Card>
                        </motion.div>
                    ))}
                </AnimatePresence>
            </div>

            {/* Pagination Placeholder */}
            <div className="flex justify-center pt-8">
                <div className="flex items-center gap-2 bg-white p-2 border border-slate-100 rounded-2xl shadow-sm">
                    {[1, 2, 3, '...', 12].map((p, i) => (
                        <button
                            key={i}
                            className={`w-10 h-10 rounded-xl font-bold text-sm transition-all ${i === 0 ? 'bg-primary-500 text-white shadow-lg shadow-primary-500/20' : 'hover:bg-slate-50 text-slate-400'}`}
                        >
                            {p}
                        </button>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default CourseListing;
