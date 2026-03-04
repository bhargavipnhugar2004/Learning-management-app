import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Lock, User, BookOpen, ArrowRight, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import Button from '../components/Button';
import Input from '../components/Input';
import Card from '../components/Card';

const RegisterPage = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log('Register attempt:', formData);
    };

    return (
        <div className="min-h-screen grid lg:grid-cols-2">
            {/* Left Side - Form */}
            <div className="flex items-center justify-center p-8 bg-slate-50 order-2 lg:order-1">
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="w-full max-w-md"
                >
                    <Card className="p-10 shadow-2xl shadow-slate-200/50" hover={false}>
                        <div className="mb-10">
                            <h2 className="text-3xl font-bold text-slate-900 mb-2">Create Account</h2>
                            <p className="text-slate-500">Join thousands of students learning today</p>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-6">
                            <Input
                                label="Full Name"
                                type="text"
                                placeholder="John Doe"
                                icon={User}
                                value={formData.name}
                                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            />
                            <Input
                                label="Email Address"
                                type="email"
                                placeholder="you@example.com"
                                icon={Mail}
                                value={formData.email}
                                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                            />
                            <Input
                                label="Password"
                                type="password"
                                placeholder="••••••••"
                                icon={Lock}
                                value={formData.password}
                                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                            />

                            <div className="p-4 bg-slate-50 rounded-xl flex items-start gap-3">
                                <ShieldCheck className="text-primary-500 mt-1 shrink-0" size={18} />
                                <p className="text-xs text-slate-500 leading-relaxed">
                                    By clicking "Create Account", you agree to our <a href="#" className="font-semibold text-primary-600">Terms of Service</a> and <a href="#" className="font-semibold text-primary-600">Privacy Policy</a>.
                                </p>
                            </div>

                            <Button type="submit" className="w-full h-14">
                                Create Account <ArrowRight size={20} />
                            </Button>
                        </form>

                        <div className="mt-10 pt-10 border-t border-slate-100 text-center">
                            <p className="text-slate-500">
                                Already have an account?{' '}
                                <Link to="/login" className="text-primary-600 font-bold hover:underline decoration-2 underline-offset-4">
                                    Log in
                                </Link>
                            </p>
                        </div>
                    </Card>
                </motion.div>
            </div>

            {/* Right Side - Visual */}
            <div className="hidden lg:flex flex-col justify-center p-20 bg-slate-900 text-white relative overflow-hidden order-1 lg:order-2">
                <div className="absolute top-0 left-0 w-full h-full opacity-20">
                    <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary-600 rounded-full blur-[120px]"></div>
                    <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-primary-400 rounded-full blur-[120px]"></div>
                </div>

                <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="relative z-10"
                >
                    <div className="flex items-center gap-3 mb-12">
                        <div className="p-3 bg-white/10 rounded-2xl backdrop-blur-md border border-white/20">
                            <BookOpen size={32} />
                        </div>
                        <span className="text-2xl font-bold tracking-tight">Antigravity LMS</span>
                    </div>

                    <h1 className="text-5xl font-extrabold mb-6 leading-tight">
                        Start your journey <br /> to success.
                    </h1>
                    <p className="text-xl text-slate-400 mb-12 max-w-md">
                        Unlock access to premium courses, expert instructors, and a community of passionate learners.
                    </p>

                    <div className="grid grid-cols-2 gap-6">
                        <div className="p-6 bg-white/5 rounded-2xl border border-white/10">
                            <div className="text-3xl font-bold mb-1">10k+</div>
                            <div className="text-sm text-slate-400 font-medium uppercase tracking-wider">Students</div>
                        </div>
                        <div className="p-6 bg-white/5 rounded-2xl border border-white/10">
                            <div className="text-3xl font-bold mb-1">500+</div>
                            <div className="text-sm text-slate-400 font-medium uppercase tracking-wider">Courses</div>
                        </div>
                    </div>
                </motion.div>
            </div>
        </div>
    );
};

export default RegisterPage;
