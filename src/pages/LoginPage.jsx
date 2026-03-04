import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Lock, BookOpen, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import Button from '../components/Button';
import Input from '../components/Input';
import Card from '../components/Card';

const LoginPage = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log('Login attempt:', { email, password });
    };

    return (
        <div className="min-h-screen grid lg:grid-cols-2">
            {/* Left Side - Visual */}
            <div className="hidden lg:flex flex-col justify-center p-20 bg-primary-600 text-white relative overflow-hidden">
                <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-96 h-96 bg-primary-500 rounded-full blur-3xl opacity-50"></div>
                <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/2 w-96 h-96 bg-primary-400 rounded-full blur-3xl opacity-30"></div>

                <motion.div
                    initial={{ opacity: 0, x: -20 }}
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
                        Empower your learning <br /> journey today.
                    </h1>
                    <p className="text-xl text-primary-100/80 mb-12 max-w-md">
                        The world's most advanced learning management system for schools and organizations.
                    </p>

                    <div className="flex flex-col gap-6">
                        <div className="flex items-center gap-4 bg-white/5 p-4 rounded-2xl border border-white/10 backdrop-blur-sm">
                            <div className="w-12 h-12 rounded-full bg-primary-400/20 flex items-center justify-center">
                                <span className="text-xl">🚀</span>
                            </div>
                            <div>
                                <h4 className="font-semibold">Interactive Courses</h4>
                                <p className="text-sm text-primary-100/60">Learn with dynamic video content and quizzes.</p>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>

            {/* Right Side - Form */}
            <div className="flex items-center justify-center p-8 bg-slate-50">
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="w-full max-w-md"
                >
                    <Card className="p-10 shadow-2xl shadow-slate-200/50" hover={false}>
                        <div className="mb-10">
                            <h2 className="text-3xl font-bold text-slate-900 mb-2">Welcome Back</h2>
                            <p className="text-slate-500">Enter your credentials to access your account</p>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-6">
                            <Input
                                label="Email Address"
                                type="email"
                                placeholder="you@example.com"
                                icon={Mail}
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                            />
                            <Input
                                label="Password"
                                type="password"
                                placeholder="••••••••"
                                icon={Lock}
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                            />

                            <div className="flex items-center justify-between text-sm">
                                <label className="flex items-center gap-2 cursor-pointer">
                                    <input type="checkbox" className="w-4 h-4 rounded border-slate-300 text-primary-600 focus:ring-primary-500" />
                                    <span className="text-slate-600">Remember me</span>
                                </label>
                                <a href="#" className="text-primary-600 font-semibold hover:text-primary-700">Forgot password?</a>
                            </div>

                            <Button type="submit" className="w-full h-14">
                                Sign In <ArrowRight size={20} />
                            </Button>
                        </form>

                        <div className="mt-10 pt-10 border-t border-slate-100 text-center">
                            <p className="text-slate-500">
                                Don't have an account?{' '}
                                <Link to="/register" className="text-primary-600 font-bold hover:underline decoration-2 underline-offset-4">
                                    Create account
                                </Link>
                            </p>
                        </div>
                    </Card>
                </motion.div>
            </div>
        </div>
    );
};

export default LoginPage;
