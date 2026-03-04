import React from 'react';
import { motion } from 'framer-motion';
import {
    Play,
    Clock,
    Users,
    Star,
    Award,
    CheckCircle2,
    ChevronRight,
    FileText,
    Lock,
    Share2,
    Heart
} from 'lucide-react';
import { useParams, Link } from 'react-router-dom';
import Card from '../components/Card';
import Button from '../components/Button';

const CourseDetails = () => {
    const syllabus = [
        { title: 'Introduction to UI/UX', lessons: 5, duration: '45m', completed: true },
        { title: 'User Research Fundamentals', lessons: 8, duration: '1h 20m', completed: true },
        { title: 'Information Architecture', lessons: 4, duration: '35m', completed: false },
        { title: 'Visual Design Systems', lessons: 12, duration: '3h 15m', completed: false, isLocked: true },
        { title: 'Prototyping with Figma', lessons: 10, duration: '2h 45m', completed: false, isLocked: true },
    ];

    return (
        <div className="space-y-12">
            {/* Course Hero */}
            <div className="grid lg:grid-cols-2 gap-12 items-center">
                <div className="space-y-8">
                    <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary-50 text-primary-600 rounded-2xl text-sm font-bold border border-primary-100">
                        <Award size={18} /> Course of the Month
                    </div>

                    <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-slate-900 leading-[1.1]">
                        Mastering UI/UX Design Fundamentals
                    </h1>

                    <p className="text-xl text-slate-500 font-medium leading-relaxed max-w-xl">
                        Learn the complete process of UI/UX design from research to high-fidelity prototyping with industry experts Sarah Jenkins.
                    </p>

                    <div className="flex flex-wrap items-center gap-8 py-4">
                        <div className="flex items-center gap-3">
                            <div className="w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center border-2 border-white shadow-sm overflow-hidden">
                                <Users className="text-slate-400" />
                            </div>
                            <div>
                                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Instructor</p>
                                <p className="font-bold text-slate-900">Sarah Jenkins</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-3">
                            <div className="w-12 h-12 rounded-full bg-amber-50 flex items-center justify-center border-2 border-white shadow-sm">
                                <Star className="text-amber-500" fill="currentColor" size={20} />
                            </div>
                            <div>
                                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Rating</p>
                                <p className="font-bold text-slate-900">4.9 (2.4k reviews)</p>
                            </div>
                        </div>
                    </div>

                    <div className="flex flex-wrap gap-4 pt-4">
                        <Link to="/player">
                            <Button className="h-16 px-10 text-lg shadow-2xl shadow-primary-500/40">
                                Start Learning Now <ChevronRight size={22} />
                            </Button>
                        </Link>
                        <Button variant="secondary" className="h-16 w-16 p-0 rounded-2xl border-slate-200">
                            <Heart size={24} className="text-slate-400" />
                        </Button>
                        <Button variant="secondary" className="h-16 w-16 p-0 rounded-2xl border-slate-200">
                            <Share2 size={24} className="text-slate-400" />
                        </Button>
                    </div>
                </div>

                <div className="relative group">
                    <div className="absolute inset-0 bg-primary-500/20 blur-[100px] rounded-full group-hover:bg-primary-500/30 transition-all duration-700"></div>
                    <Card className="p-0 overflow-hidden relative z-10 border-0 shadow-2xl shadow-slate-200/50 aspect-video flex items-center justify-center text-9xl bg-slate-900 text-white" hover={false}>
                        🎨
                        <div className="absolute inset-0 flex items-center justify-center bg-black/40 group-hover:bg-black/20 transition-all cursor-pointer">
                            <div className="w-24 h-24 rounded-full bg-white/20 backdrop-blur-md border border-white/30 flex items-center justify-center group-hover:scale-110 transition-transform">
                                <Play fill="white" size={40} className="ml-1 text-white" />
                            </div>
                        </div>
                    </Card>
                </div>
            </div>

            <div className="grid lg:grid-cols-3 gap-12 pt-8">
                {/* Syllabus Section */}
                <div className="lg:col-span-2 space-y-8">
                    <div className="flex items-center justify-between border-b border-slate-100 pb-6">
                        <h2 className="text-3xl font-bold text-slate-900">Course Syllabus</h2>
                        <p className="font-bold text-slate-500">42 lessons (12h 30m total)</p>
                    </div>

                    <div className="space-y-4">
                        {syllabus.map((section, i) => (
                            <div key={i} className={`p-6 rounded-[2rem] border transition-all ${section.isLocked ? 'bg-slate-50 border-transparent opacity-60' : 'bg-white border-slate-100 shadow-sm hover:shadow-md'}`}>
                                <div className="flex items-center justify-between gap-6">
                                    <div className="flex items-center gap-6">
                                        <div className={`w-14 h-14 rounded-2xl flex items-center justify-center text-xl font-bold ${section.completed ? 'bg-emerald-50 text-emerald-600' : 'bg-slate-100 text-slate-400'}`}>
                                            {section.completed ? <CheckCircle2 size={28} /> : <span>0{i + 1}</span>}
                                        </div>
                                        <div>
                                            <h4 className="text-xl font-bold text-slate-900 mb-1 flex items-center gap-2">
                                                {section.title}
                                                {section.isLocked && <Lock size={16} className="text-slate-400" />}
                                            </h4>
                                            <div className="flex items-center gap-4 text-sm font-semibold text-slate-400">
                                                <span className="flex items-center gap-1.5"><Play size={14} /> {section.lessons} lessons</span>
                                                <span className="flex items-center gap-1.5"><Clock size={14} /> {section.duration}</span>
                                            </div>
                                        </div>
                                    </div>
                                    <Button variant="ghost" className={`p-3 rounded-2xl ${section.isLocked ? 'hidden' : 'bg-slate-50 hover:bg-primary-500 hover:text-white'}`}>
                                        <ChevronRight size={24} />
                                    </Button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Sidebar Info */}
                <div className="space-y-8">
                    <Card className="p-8 border-primary-100 bg-primary-50/30">
                        <h3 className="text-2xl font-bold text-slate-900 mb-6">Course features</h3>
                        <div className="space-y-5">
                            {[
                                { label: 'Access on mobile and TV', icon: Play },
                                { label: '42 HD video lessons', icon: Video },
                                { label: '12 downloadable resources', icon: FileText },
                                { label: 'Certificate of completion', icon: Award },
                                { label: 'Lifetime access', icon: Clock },
                            ].map((f, i) => (
                                <div key={i} className="flex items-center gap-4 group">
                                    <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center text-primary-500 shadow-sm group-hover:scale-110 transition-transform">
                                        <f.icon size={20} />
                                    </div>
                                    <span className="font-bold text-slate-600 tracking-tight">{f.label}</span>
                                </div>
                            ))}
                        </div>
                    </Card>

                    <Card className="p-8 border-slate-100">
                        <h3 className="text-2xl font-bold text-slate-900 mb-6">About Instructor</h3>
                        <div className="flex items-center gap-4 mb-6">
                            <div className="w-20 h-20 rounded-2xl bg-slate-900 flex items-center justify-center text-3xl">
                                👩‍🎨
                            </div>
                            <div>
                                <h4 className="text-lg font-bold">Sarah Jenkins</h4>
                                <p className="text-sm font-medium text-slate-500">Sr. Product Designer</p>
                            </div>
                        </div>
                        <p className="text-slate-500 font-medium leading-relaxed mb-6">
                            Sarah has over 12 years of experience in UI/UX design and has worked with companies like Google and Netflix.
                        </p>
                        <Button variant="secondary" className="w-full h-14 border-slate-200">
                            View Profile
                        </Button>
                    </Card>
                </div>
            </div>
        </div>
    );
};

export default CourseDetails;
