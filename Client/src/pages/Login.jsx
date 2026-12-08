
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'react-hot-toast';
import api from '../utils/api';
import { useAuth } from '../context/AuthContext';
import {
    SparklesIcon,
    EnvelopeIcon,
    LockClosedIcon,
    EyeIcon,
    EyeSlashIcon,
    ArrowRightIcon,
    CheckCircleIcon,
    ChatBubbleLeftRightIcon,
    PaperAirplaneIcon,
} from '@heroicons/react/24/outline';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [showPassword, setShowPassword] = useState(false);

    const navigate = useNavigate();
    const { login } = useAuth();

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (loading) return;

        setLoading(true);

        try {
            const { data } = await api.post('/auth/login', {
                email: email.trim(),
                password,
            });

            login(data);
            toast.success('Logged in successfully!');
            navigate('/dashboard');
        } catch (error) {
            toast.error(
                error.response?.data?.message ||
                'Login failed. Please try again.'
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <main className="min-h-screen bg-slate-50">
            <div className="mx-auto flex min-h-screen max-w-[1200px] items-center justify-center p-3 sm:p-5">

                <div className="grid w-full max-w-4xl overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl shadow-slate-200/60 lg:grid-cols-2">

                    {/* Left branding panel */}
                    <section className="relative hidden flex-col justify-between overflow-hidden bg-slate-950 p-7 text-white lg:flex xl:p-8">

                        <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-indigo-600/20 blur-3xl" />
                        <div className="pointer-events-none absolute -bottom-24 -left-20 h-72 w-72 rounded-full bg-violet-600/20 blur-3xl" />

                        {/* Brand */}
                        <div className="relative z-10">
                            <Link to="/" className="inline-flex items-center gap-3">
                                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-500 shadow-lg shadow-indigo-950/40">
                                    <SparklesIcon className="h-5 w-5 text-white" />
                                </div>

                                <span className="text-lg font-bold tracking-tight">
                                    AI Cold Mail
                                </span>
                            </Link>
                        </div>

                        {/* Branding content */}
                        <div className="relative z-10 my-6">
                            <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-medium text-indigo-200">
                                <SparklesIcon className="h-4 w-4" />
                                AI-powered outreach
                            </span>

                            <h1 className="mt-4 max-w-md text-3xl font-bold leading-tight tracking-tight xl:text-4xl">
                                Better outreach.
                                <span className="mt-1 block text-indigo-400">
                                    More meaningful connections.
                                </span>
                            </h1>

                            <p className="mt-4 max-w-md text-sm leading-6 text-slate-400">
                                Create professional cold emails, personalized
                                LinkedIn messages, and thoughtful follow-ups
                                from a single workspace.
                            </p>

                            {/* Features */}
                            <div className="mt-5 space-y-3">
                                <div className="flex items-center gap-3">
                                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/5 text-indigo-300 ring-1 ring-white/10">
                                        <EnvelopeIcon className="h-5 w-5" />
                                    </div>

                                    <div>
                                        <p className="text-sm font-semibold text-slate-200">
                                            Professional cold emails
                                        </p>
                                        <p className="text-xs text-slate-500">
                                            Clear, personalized outreach
                                        </p>
                                    </div>
                                </div>

                                <div className="flex items-center gap-3">
                                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/5 text-indigo-300 ring-1 ring-white/10">
                                        <ChatBubbleLeftRightIcon className="h-5 w-5" />
                                    </div>

                                    <div>
                                        <p className="text-sm font-semibold text-slate-200">
                                            LinkedIn messages
                                        </p>
                                        <p className="text-xs text-slate-500">
                                            Start conversations naturally
                                        </p>
                                    </div>
                                </div>

                                <div className="flex items-center gap-3">
                                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/5 text-indigo-300 ring-1 ring-white/10">
                                        <PaperAirplaneIcon className="h-5 w-5" />
                                    </div>

                                    <div>
                                        <p className="text-sm font-semibold text-slate-200">
                                            Ready-to-edit follow-ups
                                        </p>
                                        <p className="text-xs text-slate-500">
                                            Keep your outreach moving
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Panel footer */}
                        <div className="relative z-10 border-t border-white/10 pt-4">
                            <p className="text-xs text-slate-500">
                                Write thoughtfully. Connect meaningfully.
                            </p>
                        </div>
                    </section>

                    {/* Right login panel */}
                    <section className="flex items-center justify-center px-5 py-6 sm:px-8 lg:px-9">
                        <div className="w-full max-w-sm">

                            {/* Mobile branding */}
                            <Link
                                to="/"
                                className="mb-7 inline-flex items-center gap-3 lg:hidden"
                            >
                                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-600">
                                    <SparklesIcon className="h-5 w-5 text-white" />
                                </div>

                                <span className="text-lg font-bold text-slate-900">
                                    AI Cold Mail
                                </span>
                            </Link>

                            {/* Heading */}
                            <div className="mb-5">
                                <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                                    <LockClosedIcon className="h-5 w-5" />
                                </div>

                                <p className="mb-1.5 text-xs font-bold uppercase tracking-[0.18em] text-indigo-600">
                                    Welcome back
                                </p>

                                <h2 className="text-2xl font-bold tracking-tight text-slate-900">
                                    Sign in to your account
                                </h2>

                                <p className="mt-2 text-sm leading-5 text-slate-500">
                                    Enter your details to access your AI
                                    outreach workspace.
                                </p>
                            </div>

                            {/* Login form */}
                            <form onSubmit={handleSubmit} className="space-y-4">

                                {/* Email */}
                                <div>
                                    <label
                                        htmlFor="login-email"
                                        className="mb-1.5 block text-sm font-semibold text-slate-700"
                                    >
                                        Email address
                                    </label>

                                    <div className="relative">
                                        <EnvelopeIcon className="pointer-events-none absolute left-3.5 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />

                                        <input
                                            id="login-email"
                                            type="email"
                                            autoComplete="email"
                                            placeholder="you@example.com"
                                            required
                                            value={email}
                                            onChange={(e) => setEmail(e.target.value)}
                                            disabled={loading}
                                            className="w-full rounded-xl border border-slate-200 bg-slate-50/60 py-3 pl-11 pr-4 text-sm text-slate-800 outline-none transition-all placeholder:text-slate-400 focus:border-indigo-400 focus:bg-white focus:ring-4 focus:ring-indigo-50 disabled:opacity-60"
                                        />
                                    </div>
                                </div>

                                {/* Password */}
                                <div>
                                    <label
                                        htmlFor="login-password"
                                        className="mb-1.5 block text-sm font-semibold text-slate-700"
                                    >
                                        Password
                                    </label>

                                    <div className="relative">
                                        <LockClosedIcon className="pointer-events-none absolute left-3.5 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />

                                        <input
                                            id="login-password"
                                            type={showPassword ? 'text' : 'password'}
                                            autoComplete="current-password"
                                            placeholder="Enter your password"
                                            required
                                            value={password}
                                            onChange={(e) => setPassword(e.target.value)}
                                            disabled={loading}
                                            className="w-full rounded-xl border border-slate-200 bg-slate-50/60 py-3 pl-11 pr-12 text-sm text-slate-800 outline-none transition-all placeholder:text-slate-400 focus:border-indigo-400 focus:bg-white focus:ring-4 focus:ring-indigo-50 disabled:opacity-60"
                                        />

                                        <button
                                            type="button"
                                            onClick={() => setShowPassword((prev) => !prev)}
                                            aria-label={
                                                showPassword
                                                    ? 'Hide password'
                                                    : 'Show password'
                                            }
                                            aria-pressed={showPassword}
                                            className="absolute right-3.5 top-1/2 -translate-y-1/2 rounded-md p-1 text-slate-400 transition-colors hover:text-indigo-600 focus:outline-none focus:ring-2 focus:ring-indigo-200"
                                        >
                                            {showPassword ? (
                                                <EyeSlashIcon className="h-5 w-5" />
                                            ) : (
                                                <EyeIcon className="h-5 w-5" />
                                            )}
                                        </button>
                                    </div>
                                </div>

                                {/* Submit button */}
                                <button
                                    type="submit"
                                    disabled={loading || !email.trim() || !password}
                                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-100 transition-all hover:bg-indigo-700 hover:shadow-indigo-200 focus:outline-none focus:ring-4 focus:ring-indigo-100 disabled:cursor-not-allowed disabled:opacity-50 disabled:shadow-none"
                                >
                                    {loading ? (
                                        <>
                                            <svg
                                                className="h-5 w-5 animate-spin"
                                                viewBox="0 0 24 24"
                                                fill="none"
                                                aria-hidden="true"
                                            >
                                                <circle
                                                    cx="12"
                                                    cy="12"
                                                    r="10"
                                                    stroke="currentColor"
                                                    strokeWidth="4"
                                                    className="opacity-25"
                                                />
                                                <path
                                                    d="M4 12a8 8 0 018-8"
                                                    stroke="currentColor"
                                                    strokeWidth="4"
                                                    strokeLinecap="round"
                                                    className="opacity-80"
                                                />
                                            </svg>
                                            Signing in...
                                        </>
                                    ) : (
                                        <>
                                            Sign in
                                            <ArrowRightIcon className="ml-auto h-4 w-4" />
                                        </>
                                    )}
                                </button>
                            </form>

                            {/* Divider */}
                            <div className="relative my-5">
                                <div className="absolute inset-0 flex items-center">
                                    <div className="w-full border-t border-slate-200" />
                                </div>

                                <div className="relative flex justify-center">
                                    <span className="bg-white px-3 text-xs text-slate-400">
                                        New to AI Cold Mail?
                                    </span>
                                </div>
                            </div>

                            {/* Signup */}
                            <Link
                                to="/signup"
                                className="flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-700 transition-all hover:border-indigo-200 hover:bg-indigo-50/50 hover:text-indigo-700 focus:outline-none focus:ring-4 focus:ring-indigo-50"
                            >
                                Create an account
                                <ArrowRightIcon className="h-4 w-4" />
                            </Link>

                            {/* Footer message */}
                            <div className="mt-5 flex items-center justify-center gap-2 text-center text-xs text-slate-400">
                                <CheckCircleIcon className="h-4 w-4 shrink-0 text-emerald-500" />
                                <span>
                                    Your workspace is ready when you are.
                                </span>
                            </div>

                            <p className="mt-4 text-center text-xs text-slate-400">
                                AI Cold Mail Studio
                            </p>
                        </div>
                    </section>
                </div>
            </div>
        </main>
    );
};

export default Login;
