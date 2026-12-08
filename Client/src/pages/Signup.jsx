

import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'react-hot-toast';
import {
    SparklesIcon,
    UserIcon,
    EnvelopeIcon,
    LockClosedIcon,
    EyeIcon,
    EyeSlashIcon,
    ArrowRightIcon,
} from '@heroicons/react/24/outline';
import api from '../utils/api';

const Signup = () => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);

    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (loading) return;

        const cleanName = name.trim();
        const cleanEmail = email.trim().toLowerCase();

        if (!cleanName || !cleanEmail || !password) {
            toast.error('Please fill in all fields.');
            return;
        }

        if (password.length < 8) {
            toast.error('Password must contain at least 8 characters.');
            return;
        }

        setLoading(true);

        try {
            const { data } = await api.post('/auth/register', {
                name: cleanName,
                email: cleanEmail,
                password,
            });

            const userId =
                data?.userId ??
                data?.user?._id ??
                data?.data?.userId ??
                data?.data?.user?._id;

            if (!userId) {
                toast.error(
                    'Registration response is missing the user ID. Check your backend response.'
                );
                return;
            }

            toast.success(data.message || 'Account created successfully!');

            navigate('/verify-otp', {
                state: {
                    userId,
                    email: cleanEmail,
                },
            });
        } catch (error) {
            toast.error(
                error.response?.data?.message ||
                'Registration failed. Please try again.'
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-slate-50 p-3 sm:p-5">
            <div className="mx-auto flex min-h-[calc(100vh-1.5rem)] max-w-5xl items-center justify-center sm:min-h-[calc(100vh-2.5rem)]">
                <div className="grid w-full max-w-4xl overflow-hidden rounded-xl border border-slate-200 bg-white shadow-lg shadow-slate-200/40 lg:grid-cols-2">

                    {/* Compact branding panel */}
                    <div className="relative hidden flex-col justify-between overflow-hidden bg-slate-950 p-7 text-white lg:flex xl:p-9">
                        <div className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-indigo-600/20 blur-3xl" />
                        <div className="absolute -bottom-16 -left-16 h-48 w-48 rounded-full bg-blue-500/10 blur-3xl" />

                        <Link to="/" className="relative flex items-center gap-2.5">
                            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-indigo-600">
                                <SparklesIcon className="h-5 w-5" />
                            </span>
                            <span className="text-lg font-bold">
                                AI Cold Mail
                            </span>
                        </Link>

                        <div className="relative my-8">
                            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-xs text-indigo-200">
                                <SparklesIcon className="h-3.5 w-3.5" />
                                AI-powered outreach
                            </span>

                            <h1 className="mt-5 text-3xl font-bold leading-tight xl:text-4xl">
                                Make every
                                <span className="block text-indigo-400">
                                    first impression
                                </span>
                                count.
                            </h1>

                            <p className="mt-3 text-sm leading-6 text-slate-300">
                                Create personalized cold emails, LinkedIn
                                messages, and follow-ups with AI.
                            </p>

                            <div className="mt-6 space-y-3">
                                {[
                                    'Write emails faster',
                                    'Generate follow-ups',
                                    'Create professional messages',
                                ].map((item) => (
                                    <div
                                        key={item}
                                        className="flex items-center gap-2.5 text-sm text-slate-300"
                                    >
                                        <span className="text-indigo-400">✓</span>
                                        {item}
                                    </div>
                                ))}
                            </div>
                        </div>

                        <p className="relative text-xs text-slate-500">
                            Less writing. More connecting.
                        </p>
                    </div>

                    {/* Compact signup form */}
                    <div className="flex min-w-0 items-center justify-center p-5 sm:p-7 lg:p-8 xl:p-9">
                        <div className="w-full max-w-sm">

                            {/* Mobile logo */}
                            <Link
                                to="/"
                                className="mb-5 flex items-center justify-center gap-2 lg:hidden"
                            >
                                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-600 text-white">
                                    <SparklesIcon className="h-4 w-4" />
                                </span>
                                <span className="text-base font-bold text-slate-900">
                                    AI Cold Mail
                                </span>
                            </Link>

                            <div className="mb-5">
                                <p className="text-xs font-semibold text-indigo-600">
                                    GET STARTED FOR FREE
                                </p>

                                <h2 className="mt-1.5 text-2xl font-bold tracking-tight text-slate-950">
                                    Create your account
                                </h2>

                                <p className="mt-1.5 text-sm leading-5 text-slate-500">
                                    Sign up to start creating smarter outreach.
                                </p>
                            </div>

                            <form onSubmit={handleSubmit} className="space-y-3.5">
                                {/* Name */}
                                <div>
                                    <label
                                        htmlFor="name"
                                        className="mb-1 block text-xs font-semibold text-slate-700"
                                    >
                                        Full name
                                    </label>

                                    <div className="relative">
                                        <UserIcon className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />

                                        <input
                                            id="name"
                                            name="name"
                                            type="text"
                                            autoComplete="name"
                                            placeholder="Enter your full name"
                                            required
                                            maxLength={100}
                                            value={name}
                                            onChange={(e) => setName(e.target.value)}
                                            disabled={loading}
                                            className="w-full rounded-lg border border-slate-200 py-2.5 pl-9 pr-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/10 disabled:bg-slate-50"
                                        />
                                    </div>
                                </div>

                                {/* Email */}
                                <div>
                                    <label
                                        htmlFor="email"
                                        className="mb-1 block text-xs font-semibold text-slate-700"
                                    >
                                        Email address
                                    </label>

                                    <div className="relative">
                                        <EnvelopeIcon className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />

                                        <input
                                            id="email"
                                            name="email"
                                            type="email"
                                            autoComplete="email"
                                            placeholder="you@example.com"
                                            required
                                            value={email}
                                            onChange={(e) => setEmail(e.target.value)}
                                            disabled={loading}
                                            className="w-full rounded-lg border border-slate-200 py-2.5 pl-9 pr-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/10 disabled:bg-slate-50"
                                        />
                                    </div>
                                </div>

                                {/* Password */}
                                <div>
                                    <label
                                        htmlFor="password"
                                        className="mb-1 block text-xs font-semibold text-slate-700"
                                    >
                                        Password
                                    </label>

                                    <div className="relative">
                                        <LockClosedIcon className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />

                                        <input
                                            id="password"
                                            name="password"
                                            type={showPassword ? 'text' : 'password'}
                                            autoComplete="new-password"
                                            placeholder="At least 8 characters"
                                            required
                                            minLength={8}
                                            value={password}
                                            onChange={(e) => setPassword(e.target.value)}
                                            disabled={loading}
                                            className="w-full rounded-lg border border-slate-200 py-2.5 pl-9 pr-10 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/10 disabled:bg-slate-50"
                                        />

                                        <button
                                            type="button"
                                            onClick={() => setShowPassword((prev) => !prev)}
                                            disabled={loading}
                                            aria-label={showPassword ? 'Hide password' : 'Show password'}
                                            className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
                                        >
                                            {showPassword ? (
                                                <EyeSlashIcon className="h-4 w-4" />
                                            ) : (
                                                <EyeIcon className="h-4 w-4" />
                                            )}
                                        </button>
                                    </div>
                                    <p className="mt-1 text-[11px] text-slate-500">
                                        Use at least 8 characters.
                                    </p>
                                </div>

                                {/* Submit */}
                                <button
                                    type="submit"
                                    disabled={loading}
                                    className="flex w-full items-center justify-center gap-2 rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 disabled:cursor-not-allowed disabled:opacity-60"
                                >
                                    {loading ? (
                                        <>
                                            <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
                                            Creating account...
                                        </>
                                    ) : (
                                        <>
                                            Create account
                                            <ArrowRightIcon className="h-4 w-4" />
                                        </>
                                    )}
                                </button>
                            </form>

                            <p className="mt-5 text-center text-sm text-slate-600">
                                Already have an account?{' '}
                                <Link
                                    to="/login"
                                    className="font-semibold text-indigo-600 hover:text-indigo-700"
                                >
                                    Sign in
                                </Link>
                            </p>

                            <p className="mt-4 text-center text-[11px] leading-4 text-slate-400">
                                Keep your account credentials secure.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Signup;

