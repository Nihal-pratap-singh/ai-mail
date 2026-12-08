
import React, { useState } from 'react';
import { toast } from 'react-hot-toast';
import api from '../utils/api';
import {
    ClipboardDocumentIcon,
    CheckIcon,
    SparklesIcon,
    EnvelopeIcon,
    ChatBubbleLeftRightIcon,
    PaperAirplaneIcon,
    ArrowPathIcon,
    CommandLineIcon,
    DocumentTextIcon,
    BoltIcon,
    ArrowUpRightIcon,
} from '@heroicons/react/24/outline';

const Dashboard = () => {
    const [prompt, setPrompt] = useState('');
    const [loading, setLoading] = useState(false);
    const [result, setResult] = useState(null);
    const [copied, setCopied] = useState('');

    const handleGenerate = async (e) => {
        e.preventDefault();

        if (!prompt.trim()) {
            toast.error('Please enter a prompt.');
            return;
        }

        setLoading(true);
        setResult(null);

        try {
            const response = await api.post('/ai/generate-email', {
                prompt: prompt.trim(),
            });

            console.log('Full API response:', response.data);

            const payload = response.data?.data;

            if (
                response.data?.success !== true ||
                !payload ||
                typeof payload !== 'object'
            ) {
                throw new Error(
                    response.data?.message ||
                    'The server did not return generated email content.'
                );
            }

            const generated = {
                subject: payload.subject || '',
                emailBody: payload.emailBody || '',
                linkedInDM: payload.linkedInDM || '',
                followUpEmail: payload.followUpEmail || '',
            };

            if (
                !generated.subject &&
                !generated.emailBody &&
                !generated.linkedInDM &&
                !generated.followUpEmail
            ) {
                throw new Error('The AI returned empty content.');
            }

            setResult(generated);
            toast.success('Email content generated successfully!');
        } catch (error) {
            console.error(
                'Generate email error:',
                error.response?.data || error.message
            );

            const message =
                error.response?.data?.message ||
                error.message ||
                'Failed to generate email. Please try again.';

            toast.error(message);
        } finally {
            setLoading(false);
        }
    };

    const copyToClipboard = async (text, type) => {
        if (!text) {
            toast.error('There is no content to copy.');
            return;
        }

        try {
            await navigator.clipboard.writeText(text);
            setCopied(type);
            toast.success('Copied to clipboard!');

            setTimeout(() => setCopied(''), 2000);
        } catch (error) {
            console.error('Clipboard error:', error);
            toast.error('Unable to copy. Check your browser permissions.');
        }
    };

    const ResultCard = ({
        title,
        subtitle,
        content,
        type,
        icon: Icon,
        number,
    }) => (
        <article className="group overflow-hidden rounded-2xl border border-slate-200 bg-white transition-all duration-200 hover:border-indigo-200 hover:shadow-lg hover:shadow-slate-200/50">
            <div className="flex items-center justify-between gap-3 border-b border-slate-100 px-5 py-4 sm:px-6">
                <div className="flex min-w-0 items-center gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                        <Icon className="h-5 w-5" />
                    </div>

                    <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                            <h3 className="text-sm font-semibold text-slate-800">
                                {title}
                            </h3>
                            <span className="rounded-md bg-slate-100 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-slate-500">
                                {number}
                            </span>
                        </div>

                        <p className="mt-0.5 text-xs text-slate-400">
                            {subtitle}
                        </p>
                    </div>
                </div>

                <button
                    type="button"
                    onClick={() => copyToClipboard(content, type)}
                    disabled={!content}
                    aria-label={`Copy ${title}`}
                    className={`flex shrink-0 items-center gap-2 rounded-lg border px-3 py-2 text-xs font-semibold transition-all ${
                        copied === type
                            ? 'border-emerald-200 bg-emerald-50 text-emerald-700'
                            : 'border-slate-200 bg-white text-slate-600 hover:border-indigo-200 hover:bg-indigo-50 hover:text-indigo-700'
                    } disabled:cursor-not-allowed disabled:opacity-40`}
                >
                    {copied === type ? (
                        <CheckIcon className="h-4 w-4" />
                    ) : (
                        <ClipboardDocumentIcon className="h-4 w-4" />
                    )}
                    <span className="hidden sm:inline">
                        {copied === type ? 'Copied' : 'Copy'}
                    </span>
                </button>
            </div>

            <div className="px-5 py-5 sm:px-6">
                <p className="whitespace-pre-wrap break-words text-sm leading-7 text-slate-600">
                    {content || 'No content was returned for this section.'}
                </p>
            </div>
        </article>
    );

    const examples = [
        {
            title: 'SaaS outreach',
            description: 'Introduce a software product to potential customers.',
            prompt:
                'Write a professional cold email to a marketing director at a SaaS company introducing our AI analytics platform. Keep it concise and include a clear call to action.',
        },
        {
            title: 'Freelance proposal',
            description: 'Reach out to a business about your services.',
            prompt:
                'Write a personalized cold email to a startup founder offering my web development services. Keep the tone professional, friendly, and focused on their potential needs.',
        },
        {
            title: 'Sales follow-up',
            description: 'Reconnect with a prospect after your first email.',
            prompt:
                'Write a polite follow-up email to a business prospect who has not replied to my initial outreach. Keep it brief, respectful, and include a simple call to action.',
        },
    ];

    return (
        <div className="min-h-screen bg-slate-50 text-slate-900">
            <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8 lg:py-9">

                {/* Page header */}
                <header className="mb-8 flex flex-col justify-between gap-5 border-b border-slate-200 pb-7 sm:flex-row sm:items-center">
                    <div className="flex items-center gap-4">
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-indigo-600 text-white shadow-lg shadow-indigo-200">
                            <SparklesIcon className="h-6 w-6" />
                        </div>

                        <div>
                            <div className="flex flex-wrap items-center gap-2">
                                <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                                    AI Cold Mail
                                </h1>
                                <span className="rounded-full border border-indigo-100 bg-indigo-50 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-indigo-700">
                                    AI Studio
                                </span>
                            </div>

                            <p className="mt-1 text-sm text-slate-500">
                                Create smarter outreach. Start better conversations.
                            </p>
                        </div>
                    </div>

                    <div className="flex w-fit items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5">
                        <span className="relative flex h-2.5 w-2.5">
                            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-50" />
                            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
                        </span>
                        <span className="text-xs font-semibold text-slate-600">
                            AI Workspace
                        </span>
                    </div>
                </header>

                {/* Intro */}
                <section className="mb-7">
                    <p className="mb-2 text-xs font-bold uppercase tracking-[0.18em] text-indigo-600">
                        Your outreach workspace
                    </p>

                    <h2 className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
                        Turn your ideas into conversations.
                    </h2>

                    <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-500">
                        Describe your offer, audience, and goal. Generate a
                        cold email, LinkedIn message, and follow-up in one place.
                    </p>
                </section>

                {/* Main workspace */}
                <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">

                    {/* Prompt panel */}
                    <section className="lg:col-span-5">
                        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                            <div className="border-b border-slate-100 px-5 py-5 sm:px-6">
                                <div className="flex items-center gap-3">
                                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-100 text-slate-700">
                                        <CommandLineIcon className="h-5 w-5" />
                                    </div>

                                    <div>
                                        <h3 className="font-semibold text-slate-900">
                                            Campaign details
                                        </h3>
                                        <p className="mt-0.5 text-xs text-slate-500">
                                            Tell the AI what you want to achieve
                                        </p>
                                    </div>
                                </div>
                            </div>

                            <form
                                onSubmit={handleGenerate}
                                className="p-5 sm:p-6"
                            >
                                <div className="mb-2 flex items-center justify-between gap-3">
                                    <label
                                        htmlFor="campaign-prompt"
                                        className="text-sm font-semibold text-slate-700"
                                    >
                                        Your prompt
                                    </label>

                                    <span className={`text-xs ${
                                        prompt.length > 5000
                                            ? 'text-red-600'
                                            : 'text-slate-400'
                                    }`}>
                                        {prompt.length}/5000
                                    </span>
                                </div>

                                <textarea
                                    id="campaign-prompt"
                                    value={prompt}
                                    onChange={(e) => setPrompt(e.target.value)}
                                    maxLength={5000}
                                    required
                                    rows={9}
                                    disabled={loading}
                                    className="w-full resize-y rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-4 text-sm leading-7 text-slate-700 outline-none transition-all placeholder:text-slate-400 focus:border-indigo-400 focus:bg-white focus:ring-4 focus:ring-indigo-50 disabled:opacity-60"
                                    placeholder="Example: Write a cold email to a marketing director at a SaaS company introducing our analytics platform. Keep it professional and include a clear call to action..."
                                />

                                <div className="mt-3 flex items-start gap-2 rounded-xl bg-amber-50 px-3.5 py-3">
                                    <BoltIcon className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
                                    <p className="text-xs leading-5 text-amber-800">
                                        <span className="font-semibold">
                                            Pro tip:
                                        </span>{' '}
                                        Include your target audience, product,
                                        key benefit, and desired next step for
                                        more relevant copy.
                                    </p>
                                </div>

                                <button
                                    type="submit"
                                    disabled={
                                        loading ||
                                        !prompt.trim() ||
                                        prompt.trim().length > 5000
                                    }
                                    className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 py-3.5 text-sm font-semibold text-white shadow-lg shadow-indigo-100 transition-all hover:bg-indigo-700 hover:shadow-indigo-200 focus:outline-none focus:ring-4 focus:ring-indigo-100 disabled:cursor-not-allowed disabled:opacity-50 disabled:shadow-none"
                                >
                                    {loading ? (
                                        <>
                                            <ArrowPathIcon className="h-5 w-5 animate-spin" />
                                            Generating your campaign...
                                        </>
                                    ) : (
                                        <>
                                            <SparklesIcon className="h-5 w-5" />
                                            Generate campaign
                                            <ArrowUpRightIcon className="ml-auto h-4 w-4" />
                                        </>
                                    )}
                                </button>

                                <p className="mt-3 text-center text-[11px] leading-5 text-slate-400">
                                    Review generated content before sending it
                                    to your prospects.
                                </p>
                            </form>
                        </div>

                        {/* Prompt examples */}
                        <div className="mt-5">
                            <h3 className="mb-3 text-xs font-bold uppercase tracking-wider text-slate-500">
                                Quick-start prompts
                            </h3>

                            <div className="space-y-2.5">
                                {examples.map((example) => (
                                    <button
                                        key={example.title}
                                        type="button"
                                        disabled={loading}
                                        onClick={() => setPrompt(example.prompt)}
                                        className="group flex w-full items-start justify-between gap-3 rounded-xl border border-slate-200 bg-white p-4 text-left transition-all hover:border-indigo-200 hover:bg-indigo-50/40 disabled:cursor-not-allowed disabled:opacity-50"
                                    >
                                        <div>
                                            <p className="text-sm font-semibold text-slate-800 group-hover:text-indigo-700">
                                                {example.title}
                                            </p>
                                            <p className="mt-1 text-xs leading-5 text-slate-500">
                                                {example.description}
                                            </p>
                                        </div>

                                        <ArrowUpRightIcon className="mt-0.5 h-4 w-4 shrink-0 text-slate-400 transition-colors group-hover:text-indigo-600" />
                                    </button>
                                ))}
                            </div>
                        </div>
                    </section>

                    {/* Results panel */}
                    <section className="min-w-0 lg:col-span-7">
                        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                            <div>
                                <h3 className="text-lg font-bold text-slate-900">
                                    Generated content
                                </h3>
                                <p className="mt-1 text-xs text-slate-500">
                                    Your outreach messages appear here.
                                </p>
                            </div>

                            {result && (
                                <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-700">
                                    <CheckIcon className="h-4 w-4" />
                                    Generated
                                </span>
                            )}
                        </div>

                        {loading ? (
                            <div className="flex min-h-80 flex-col items-center justify-center rounded-2xl border border-slate-200 bg-white p-8 text-center">
                                <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600">
                                    <SparklesIcon className="h-7 w-7 animate-pulse" />
                                </div>

                                <h4 className="text-base font-semibold text-slate-900">
                                    Crafting your campaign
                                </h4>

                                <p className="mt-2 max-w-xs text-sm leading-6 text-slate-500">
                                    Your AI assistant is preparing your
                                    subject line and outreach messages.
                                </p>

                                <div className="mt-6 h-1.5 w-48 overflow-hidden rounded-full bg-slate-100">
                                    <div className="h-full w-2/3 animate-pulse rounded-full bg-indigo-500" />
                                </div>
                            </div>
                        ) : result ? (
                            <div className="space-y-4">
                                <ResultCard
                                    number="01"
                                    title="Subject line"
                                    subtitle="Make the first impression count"
                                    content={result.subject}
                                    type="subject"
                                    icon={DocumentTextIcon}
                                />

                                <ResultCard
                                    number="02"
                                    title="Cold email"
                                    subtitle="Your primary outreach message"
                                    content={result.emailBody}
                                    type="email"
                                    icon={EnvelopeIcon}
                                />

                                <ResultCard
                                    number="03"
                                    title="LinkedIn message"
                                    subtitle="A shorter, conversational introduction"
                                    content={result.linkedInDM}
                                    type="linkedin"
                                    icon={ChatBubbleLeftRightIcon}
                                />

                                <ResultCard
                                    number="04"
                                    title="Follow-up email"
                                    subtitle="Continue the conversation professionally"
                                    content={result.followUpEmail}
                                    type="followup"
                                    icon={PaperAirplaneIcon}
                                />

                                <div className="flex items-start gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3.5">
                                    <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                                    <p className="text-xs leading-5 text-slate-500">
                                        <span className="font-semibold text-slate-700">
                                            Ready for review.
                                        </span>{' '}
                                        Personalize the message and verify any
                                        claims before sending.
                                    </p>
                                </div>
                            </div>
                        ) : (
                            <div className="flex min-h-[420px] flex-col items-center justify-center overflow-hidden rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-12 text-center">
                                <div className="relative mb-6">
                                    <div className="flex h-20 w-20 items-center justify-center rounded-3xl bg-indigo-50 text-indigo-600">
                                        <EnvelopeIcon className="h-9 w-9" />
                                    </div>

                                    <div className="absolute -right-2 -top-2 flex h-8 w-8 items-center justify-center rounded-xl border border-indigo-100 bg-white text-indigo-600 shadow-sm">
                                        <SparklesIcon className="h-4 w-4" />
                                    </div>
                                </div>

                                <h4 className="text-lg font-bold text-slate-900">
                                    Your next campaign starts here
                                </h4>

                                <p className="mt-2 max-w-sm text-sm leading-6 text-slate-500">
                                    Enter your campaign details or select a
                                    quick-start prompt. Your generated email,
                                    LinkedIn message, and follow-up will show
                                    up here.
                                </p>

                                <div className="mt-7 grid w-full max-w-sm grid-cols-3 gap-3">
                                    <div className="rounded-xl border border-slate-100 bg-slate-50 p-3">
                                        <EnvelopeIcon className="mx-auto h-5 w-5 text-indigo-500" />
                                        <p className="mt-2 text-[11px] font-semibold text-slate-600">
                                            Cold email
                                        </p>
                                    </div>

                                    <div className="rounded-xl border border-slate-100 bg-slate-50 p-3">
                                        <ChatBubbleLeftRightIcon className="mx-auto h-5 w-5 text-indigo-500" />
                                        <p className="mt-2 text-[11px] font-semibold text-slate-600">
                                            LinkedIn DM
                                        </p>
                                    </div>

                                    <div className="rounded-xl border border-slate-100 bg-slate-50 p-3">
                                        <PaperAirplaneIcon className="mx-auto h-5 w-5 text-indigo-500" />
                                        <p className="mt-2 text-[11px] font-semibold text-slate-600">
                                            Follow-up
                                        </p>
                                    </div>
                                </div>
                            </div>
                        )}
                    </section>
                </div>

                {/* Footer */}
                <footer className="mt-10 flex flex-col gap-2 border-t border-slate-200 pt-5 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between">
                    <p>AI Cold Mail Studio</p>
                    <p>Write thoughtfully. Connect meaningfully.</p>
                </footer>
            </div>
        </div>
    );
};

export default Dashboard;
