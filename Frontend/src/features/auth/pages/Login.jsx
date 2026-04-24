import React, { useState } from 'react';
import { Link, useNavigate, Navigate } from 'react-router';
import { useAuth } from '../hook/useAuth';
import { useSelector } from 'react-redux';
import { motion } from 'framer-motion';
import { Mail, Lock, ArrowRight, Sparkles } from 'lucide-react';

const Login = () => {
    const [ email, setEmail ] = useState('');
    const [ password, setPassword ] = useState('');

    const user = useSelector(state => state.auth.user);
    const loading = useSelector(state => state.auth.loading);
    const { handleLogin } = useAuth();
    const navigate = useNavigate();

    const submitForm = async (event) => {
        event.preventDefault();
        const payload = { email, password };
        await handleLogin(payload);
        navigate("/");
    };

    if (!loading && user) {
        return <Navigate to="/" replace />;
    }

    return (
        <section className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#050505] px-4 py-10 sm:px-6 lg:px-8">
            {/* Ambient Background Blobs */}
            <motion.div 
                animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }} 
                transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -left-40 -top-40 h-96 w-96 rounded-full bg-[#31b8c6] object-cover mix-blend-screen opacity-40 blur-[128px]"
            />
            <motion.div 
                animate={{ scale: [1, 1.5, 1], opacity: [0.3, 0.6, 0.3] }} 
                transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 2 }}
                className="absolute -bottom-40 -right-40 h-96 w-96 rounded-full bg-[#8b5cf6] object-cover mix-blend-screen opacity-40 blur-[128px]"
            />

            <motion.div 
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="glass-panel z-10 w-full max-w-md rounded-3xl p-8 sm:p-10"
            >
                <div className="mb-8 flex flex-col items-center text-center">
                    <motion.div 
                        initial={{ scale: 0 }} 
                        animate={{ scale: 1 }} 
                        transition={{ delay: 0.2, type: 'spring' }}
                        className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-[#31b8c6] to-[#8b5cf6] shadow-[0_0_20px_rgba(49,184,198,0.5)]"
                    >
                        <Sparkles className="h-7 w-7 text-white" />
                    </motion.div>
                    <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
                        Welcome Back
                    </h1>
                    <p className="mt-3 text-sm text-zinc-400">
                        Sign in to continue your journey.
                    </p>
                </div>

                <form onSubmit={submitForm} className="space-y-6">
                    <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3 }}>
                        <label htmlFor="email" className="mb-2 block text-sm font-medium text-zinc-300">
                            Email Address
                        </label>
                        <div className="relative">
                            <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4">
                                <Mail className="h-5 w-5 text-zinc-500" />
                            </div>
                            <input
                                id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required
                                placeholder="you@example.com"
                                className="glass-input block w-full rounded-xl py-3 pl-11 pr-4 text-white placeholder-zinc-500 transition-all focus:border-[#8b5cf6] focus:outline-none focus:ring-1 focus:ring-[#8b5cf6]"
                            />
                        </div>
                    </motion.div>

                    <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.4 }}>
                        <label htmlFor="password" className="mb-2 block text-sm font-medium text-zinc-300">
                            Password
                        </label>
                        <div className="relative">
                            <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4">
                                <Lock className="h-5 w-5 text-zinc-500" />
                            </div>
                            <input
                                id="password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} required
                                placeholder="Enter your password"
                                className="glass-input block w-full rounded-xl py-3 pl-11 pr-4 text-white placeholder-zinc-500 transition-all focus:border-[#8b5cf6] focus:outline-none focus:ring-1 focus:ring-[#8b5cf6]"
                            />
                        </div>
                    </motion.div>

                    <motion.button
                        initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}
                        whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
                        type="submit"
                        className="group relative flex w-full justify-center overflow-hidden rounded-xl bg-gradient-to-r from-[#31b8c6] to-[#8b5cf6] px-4 py-3 font-semibold text-white shadow-lg transition-all hover:shadow-[0_0_20px_rgba(139,92,246,0.4)] focus:outline-none focus:ring-2 focus:ring-[#8b5cf6] focus:ring-offset-2 focus:ring-offset-zinc-900"
                    >
                        <span className="flex items-center gap-2">
                            Sign In
                            <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
                        </span>
                    </motion.button>
                </form>

                <motion.p 
                    initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }}
                    className="mt-8 text-center text-sm text-zinc-400"
                >
                    Don&apos;t have an account?{' '}
                    <Link to="/register" className="font-semibold text-gradient transition-all hover:opacity-80">
                        Create one now
                    </Link>
                </motion.p>
            </motion.div>
        </section>
    );
};

export default Login;