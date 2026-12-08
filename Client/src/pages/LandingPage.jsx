
import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import {
    ArrowRightIcon,
    BoltIcon,
    ChartBarIcon,
    DocumentTextIcon,
    SparklesIcon,
    EnvelopeIcon,
    ChatBubbleLeftRightIcon,
    CheckCircleIcon,
    PaperAirplaneIcon,
} from '@heroicons/react/24/outline';

const LandingPage = () => {
    const { user } = useAuth();

    const features = [
        {
            name: 'Lightning-fast generation',
            description:
                'Create personalized cold emails in seconds with AI-assisted writing.',
            icon: BoltIcon,
            number: '01',
        },
        {
            name: 'Multi-channel outreach',
            description:
                'Generate a cold email, LinkedIn message, and follow-up in one workflow.',
            icon: DocumentTextIcon,
            number: '02',
        },
        {
            name: 'More thoughtful outreach',
            description:
                'Craft relevant, professional messages that make starting conversations easier.',
            icon: ChartBarIcon,
            number: '03',
        },
    ];

    const workflow = [
        {
            title: 'Describe your goal',
            description: 'Tell the AI about your offer and target audience.',
            icon: ChatBubbleLeftRightIcon,
        },
        {
            title: 'Generate your messages',
            description: 'Get an email, LinkedIn DM, and follow-up.',
            icon: SparklesIcon,
        },
        {
            title: 'Review and send',
            description: 'Personalize the copy before reaching out.',
            icon: PaperAirplaneIcon,
        },
    ];

    return (
        <div className="min-h-screen overflow-x-hidden bg-white font-sans text-slate-900 selection:bg-indigo-100 selection:text-indigo-900">

            {/* Navigation */}
            <nav className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/90 backdrop-blur-xl">
                <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
                    <Link to="/" className="inline-flex items-center gap-2.5">
                        <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-md shadow-indigo-200">
                            <SparklesIcon className="h-5 w-5" />
                        </span>

                        <span className="text-lg font-extrabold tracking-tight text-slate-900">
                            AI Cold Mail
                        </span>
                    </Link>

                    <div className="flex items-center gap-3 sm:gap-5">
                        {user ? (
                            <Link
                                to="/dashboard"
                                className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-700 focus:outline-none focus:ring-4 focus:ring-indigo-100"
                            >
                                Dashboard
                                <ArrowRightIcon className="h-4 w-4" />
                            </Link>
                        ) : (
                            <>
                                <Link
                                    to="/login"
                                    className="rounded-lg px-2 py-2 text-sm font-semibold text-slate-600 transition hover:text-indigo-600 sm:px-3"
                                >
                                    Log in
                                </Link>

                                <Link
                                    to="/signup"
                                    className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700 hover:shadow-md focus:outline-none focus:ring-4 focus:ring-indigo-100"
                                >
                                    Get started
                                    <ArrowRightIcon className="h-4 w-4" />
                                </Link>
                            </>
                        )}
                    </div>
                </div>
            </nav>

            {/* Hero */}
            <main>
                <section className="relative isolate overflow-hidden">
                    {/* Background decoration */}
                    <div
                        className="pointer-events-none absolute -right-32 -top-24 -z-10 h-96 w-96 rounded-full bg-indigo-100/70 blur-3xl"
                        aria-hidden="true"
                    />
                    <div
                        className="pointer-events-none absolute -left-32 top-40 -z-10 h-72 w-72 rounded-full bg-violet-100/60 blur-3xl"
                        aria-hidden="true"
                    />

                    <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-14 sm:px-6 sm:py-20 lg:grid-cols-2 lg:gap-12 lg:py-24">

                        {/* Hero copy */}
                        <div>
                            <div className="inline-flex items-center gap-2 rounded-full border border-indigo-100 bg-white/80 px-3 py-1.5 text-xs font-semibold text-indigo-700 shadow-sm">
                                <SparklesIcon className="h-4 w-4" />
                                Your AI-powered outreach workspace
                            </div>

                            <h1 className="mt-6 max-w-xl text-4xl font-extrabold leading-[1.12] tracking-tight text-slate-950 sm:text-5xl lg:text-[3.5rem]">
                                Write cold emails that{' '}
                                <span className="bg-gradient-to-r from-indigo-600 to-violet-600 bg-clip-text text-transparent">
                                    start conversations.
                                </span>
                            </h1>

                            <p className="mt-5 max-w-lg text-base leading-7 text-slate-600 sm:text-lg">
                                Stop spending hours drafting outreach. Describe
                                your audience and offer, and generate professional
                                emails, LinkedIn messages, and follow-ups in one place.
                            </p>

                            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                                <Link
                                    to={user ? '/dashboard' : '/signup'}
                                    className="group inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-indigo-200 transition-all hover:-translate-y-0.5 hover:bg-indigo-700 hover:shadow-xl focus:outline-none focus:ring-4 focus:ring-indigo-100"
                                >
                                    {user ? 'Open dashboard' : 'Start generating for free'}
                                    <ArrowRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                                </Link>

                                <a
                                    href="#how-it-works"
                                    className="inline-flex items-center justify-center rounded-xl border border-slate-200 bg-white px-6 py-3.5 text-sm font-semibold text-slate-700 transition hover:border-indigo-200 hover:bg-indigo-50/50 hover:text-indigo-700"
                                >
                                    See how it works
                                </a>
                            </div>

                            <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium text-slate-500">
                                <span className="inline-flex items-center gap-1.5">
                                    <CheckCircleIcon className="h-4 w-4 text-emerald-500" />
                                    Simple workflow
                                </span>
                                <span className="inline-flex items-center gap-1.5">
                                    <CheckCircleIcon className="h-4 w-4 text-emerald-500" />
                                    Editable AI content
                                </span>
                                <span className="inline-flex items-center gap-1.5">
                                    <CheckCircleIcon className="h-4 w-4 text-emerald-500" />
                                    Three message types
                                </span>
                            </div>
                        </div>

                        {/* Product preview */}
                        <div className="relative mx-auto w-full max-w-md lg:max-w-none">
                            <div className="absolute -inset-4 -z-10 rounded-[2rem] bg-gradient-to-br from-indigo-100 via-violet-50 to-slate-100 blur-xl" />

                            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl shadow-slate-200/70">
                                {/* Preview header */}
                                <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
                                    <div className="flex items-center gap-3">
                                        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                                            <SparklesIcon className="h-5 w-5" />
                                        </div>

                                        <div>
                                            <p className="text-sm font-bold text-slate-900">
                                                Campaign studio
                                            </p>
                                            <p className="text-xs text-slate-500">
                                                AI-generated outreach
                                            </p>
                                        </div>
                                    </div>

                                    <span className="rounded-full border border-emerald-100 bg-emerald-50 px-2.5 py-1 text-[10px] font-bold text-emerald-700">
                                        PREVIEW
                                    </span>
                                </div>

                                {/* Preview prompt */}
                                <div className="p-5">
                                    <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-slate-500">
                                        Campaign prompt
                                    </p>

                                    <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                                        <p className="text-sm leading-6 text-slate-600">
                                            Introduce our software to a potential
                                            customer. Keep the message concise,
                                            professional, and personalized.
                                        </p>
                                    </div>

                                    <div className="my-5 flex items-center gap-3">
                                        <div className="h-px flex-1 bg-slate-200" />
                                        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-600">
                                            <SparklesIcon className="h-4 w-4" />
                                            Generated outputs
                                        </span>
                                        <div className="h-px flex-1 bg-slate-200" />
                                    </div>

                                    {/* Preview cards */}
                                    <div className="space-y-3">
                                        <div className="rounded-xl border border-indigo-100 bg-indigo-50/40 p-3.5">
                                            <div className="flex items-center gap-2">
                                                <EnvelopeIcon className="h-4 w-4 text-indigo-600" />
                                                <p className="text-xs font-bold text-slate-800">
                                                    Cold email
                                                </p>
                                                <span className="ml-auto text-[10px] font-semibold text-indigo-600">
                                                    01
                                                </span>
                                            </div>

                                            <div className="mt-3 space-y-2">
                                                <div className="h-2 w-3/4 rounded-full bg-slate-200" />
                                                <div className="h-2 w-full rounded-full bg-slate-200/80" />
                                                <div className="h-2 w-5/6 rounded-full bg-slate-200/80" />
                                            </div>
                                        </div>

                                        <div className="rounded-xl border border-slate-200 p-3.5">
                                            <div className="flex items-center gap-2">
                                                <ChatBubbleLeftRightIcon className="h-4 w-4 text-indigo-600" />
                                                <p className="text-xs font-bold text-slate-800">
                                                    LinkedIn message
                                                </p>
                                                <span className="ml-auto text-[10px] font-semibold text-slate-400">
                                                    02
                                                </span>
                                            </div>

                                            <div className="mt-3 h-2 w-4/5 rounded-full bg-slate-100" />
                                        </div>

                                        <div className="rounded-xl border border-slate-200 p-3.5">
                                            <div className="flex items-center gap-2">
                                                <PaperAirplaneIcon className="h-4 w-4 text-indigo-600" />
                                                <p className="text-xs font-bold text-slate-800">
                                                    Follow-up email
                                                </p>
                                                <span className="ml-auto text-[10px] font-semibold text-slate-400">
                                                    03
                                                </span>
                                            </div>

                                            <div className="mt-3 space-y-2">
                                                <div className="h-2 w-full rounded-full bg-slate-100" />
                                                <div className="h-2 w-2/3 rounded-full bg-slate-100" />
                                            </div>
                                        </div>
                                    </div>

                                    <div className="mt-4 flex items-center gap-2 rounded-lg bg-slate-50 px-3 py-2.5">
                                        <CheckCircleIcon className="h-4 w-4 shrink-0 text-emerald-500" />
                                        <p className="text-xs text-slate-600">
                                            Ready for your review and personalization
                                        </p>
                                    </div>
                                </div>
                            </div>

                            <div className="absolute -bottom-4 -left-2 hidden items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 shadow-lg sm:flex">
                                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-50 text-emerald-600">
                                    <CheckCircleIcon className="h-5 w-5" />
                                </span>
                                <div>
                                    <p className="text-xs font-bold text-slate-800">
                                        One simple workflow
                                    </p>
                                    <p className="text-[10px] text-slate-500">
                                        Three outreach formats
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Features */}
                <section
                    id="features"
                    className="border-y border-slate-100 bg-slate-50/80 py-14 sm:py-16"
                >
                    <div className="mx-auto max-w-6xl px-4 sm:px-6">
                        <div className="mx-auto mb-9 max-w-2xl text-center">
                            <p className="text-xs font-bold uppercase tracking-[0.18em] text-indigo-600">
                                Made for better outreach
                            </p>

                            <h2 className="mt-3 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                                Everything you need to start conversations
                            </h2>

                            <p className="mt-3 text-sm leading-6 text-slate-600 sm:text-base">
                                Spend less time drafting and more time building
                                meaningful business relationships.
                            </p>
                        </div>

                        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                            {features.map((feature) => {
                                const Icon = feature.icon;

                                return (
                                    <article
                                        key={feature.name}
                                        className="group rounded-2xl border border-slate-200 bg-white p-6 transition-all duration-200 hover:-translate-y-1 hover:border-indigo-200 hover:shadow-lg hover:shadow-slate-200/50"
                                    >
                                        <div className="flex items-center justify-between">
                                            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 transition-colors group-hover:bg-indigo-600 group-hover:text-white">
                                                <Icon className="h-5 w-5" />
                                            </div>

                                            <span className="text-xs font-bold tracking-widest text-slate-300">
                                                {feature.number}
                                            </span>
                                        </div>

                                        <h3 className="mt-5 text-base font-bold text-slate-900">
                                            {feature.name}
                                        </h3>

                                        <p className="mt-2 text-sm leading-6 text-slate-600">
                                            {feature.description}
                                        </p>
                                    </article>
                                );
                            })}
                        </div>
                    </div>
                </section>

                {/* How it works */}
                <section
                    id="how-it-works"
                    className="bg-white py-14 sm:py-16"
                >
                    <div className="mx-auto max-w-6xl px-4 sm:px-6">
                        <div className="mb-9 text-center">
                            <p className="text-xs font-bold uppercase tracking-[0.18em] text-indigo-600">
                                Simple by design
                            </p>

                            <h2 className="mt-3 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                                From idea to outreach in three steps
                            </h2>
                        </div>

                        <div className="grid grid-cols-1 gap-7 md:grid-cols-3">
                            {workflow.map((step, index) => {
                                const Icon = step.icon;

                                return (
                                    <div
                                        key={step.title}
                                        className="relative text-center"
                                    >
                                        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600">
                                            <Icon className="h-6 w-6" />
                                        </div>

                                        <p className="mt-4 text-xs font-bold uppercase tracking-wider text-indigo-600">
                                            Step 0{index + 1}
                                        </p>

                                        <h3 className="mt-2 text-base font-bold text-slate-900">
                                            {step.title}
                                        </h3>

                                        <p className="mx-auto mt-2 max-w-xs text-sm leading-6 text-slate-600">
                                            {step.description}
                                        </p>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </section>

                {/* CTA */}
                <section className="px-4 pb-14 sm:px-6 sm:pb-16">
                    <div className="relative mx-auto max-w-6xl overflow-hidden rounded-3xl bg-slate-950 px-6 py-10 sm:px-10 sm:py-12 lg:px-14">
                        <div className="pointer-events-none absolute -right-16 -top-28 h-72 w-72 rounded-full bg-indigo-600/30 blur-3xl" />
                        <div className="pointer-events-none absolute -bottom-32 left-1/4 h-64 w-64 rounded-full bg-violet-600/20 blur-3xl" />

                        <div className="relative flex flex-col items-start justify-between gap-7 md:flex-row md:items-center">
                            <div className="max-w-xl">
                                <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-semibold text-indigo-200">
                                    <SparklesIcon className="h-4 w-4" />
                                    Your next campaign starts here
                                </span>

                                <h2 className="mt-4 text-2xl font-bold tracking-tight text-white sm:text-3xl">
                                    Ready to improve your outreach?
                                </h2>

                                <p className="mt-3 text-sm leading-6 text-slate-400 sm:text-base">
                                    Create your account and start drafting
                                    personalized outreach with AI assistance.
                                </p>
                            </div>

                            <Link
                                to={user ? '/dashboard' : '/signup'}
                                className="group inline-flex shrink-0 items-center gap-2 rounded-xl bg-indigo-500 px-5 py-3.5 text-sm font-semibold text-white transition-all hover:bg-indigo-400 focus:outline-none focus:ring-4 focus:ring-indigo-300/30"
                            >
                                {user ? 'Go to dashboard' : 'Create free account'}
                                <ArrowRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                            </Link>
                        </div>
                    </div>
                </section>
            </main>

            {/* Footer */}
            <footer className="border-t border-slate-200 bg-white">
                <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-4 py-6 text-center sm:flex-row sm:px-6 sm:text-left">
                    <Link to="/" className="inline-flex items-center gap-2">
                        <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-indigo-600 text-white">
                            <SparklesIcon className="h-4 w-4" />
                        </span>

                        <span className="text-sm font-bold text-slate-800">
                            AI Cold Mail
                        </span>
                    </Link>

                    <p className="text-xs text-slate-500">
                        © {new Date().getFullYear()} AI Cold Mail. All rights reserved.
                    </p>

                    <Link
                        to="/login"
                        className="text-xs font-semibold text-slate-500 transition hover:text-indigo-600"
                    >
                        Sign in
                    </Link>
                </div>
            </footer>
        </div>
    );
};

export default LandingPage;
