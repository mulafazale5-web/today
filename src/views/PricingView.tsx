import React from 'react';
import { useApp } from '../context/AppContext';
import { Check, Zap, Award, Sparkles, HelpCircle, ShieldCheck } from 'lucide-react';

export const PricingView: React.FC = () => {
  const { openAuthModal, currentUser, navigateTo } = useApp();

  const plans = [
    {
      name: 'Free Learner',
      price: '$0',
      period: 'forever free',
      description: 'Ideal for beginners seeking structured video tracks and basic quizzes.',
      isPopular: false,
      features: [
        'Access to all open course tracks',
        'YouTube classroom video player',
        'Interactive code & grammar notes',
        'Module checkpoint quizzes',
        'My Notes cloud notebook',
        'Community discussion support'
      ],
      cta: 'Start Learning Free',
      action: () => (currentUser ? navigateTo('courses') : openAuthModal('register'))
    },
    {
      name: 'Student Pro',
      price: '$19',
      period: 'per month',
      description: 'Best for career switchers preparing for software engineering and global interviews.',
      isPopular: true,
      features: [
        'Everything in Free Learner',
        'Official Verified PDF Certificates',
        'Unique Verification ID & Public Registry',
        'Instructor feedback on Capstone Projects',
        'Downloadable Full-Res Resource Packs',
        'Priority 1-on-1 Q&A Mentorship',
        'Early access to new masterclasses'
      ],
      cta: 'Get Student Pro',
      action: () => (currentUser ? navigateTo('courses') : openAuthModal('register'))
    },
    {
      name: 'Academy Lifetime',
      price: '$149',
      period: 'one-time payment',
      description: 'Full lifetime pass to all current and future curriculum with unlimited certificates.',
      isPopular: false,
      features: [
        'Unlimited lifetime access to all tracks',
        'Unlimited verified digital certificates',
        'All downloadable cheat sheets & eBooks',
        'Exclusive Discord & Telegram VIP group',
        'Lifetime platform updates & masterclasses',
        'Direct instructor portfolio review'
      ],
      cta: 'Unlock Lifetime Access',
      action: () => (currentUser ? navigateTo('courses') : openAuthModal('register'))
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      {/* Header */}
      <div className="text-center space-y-3 max-w-2xl mx-auto">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-950/50 text-xs font-bold text-blue-600 dark:text-blue-400 border border-blue-200 dark:border-blue-800">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Simple, Transparent Tuition</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white tracking-tight">
          Invest in Your Digital Future
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
          Learn for free or upgrade to earn verifiable certifications, capstone reviews, and career coaching.
        </p>
      </div>

      {/* Pricing Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
        {plans.map((plan, idx) => (
          <div
            key={idx}
            className={`rounded-3xl p-8 bg-white dark:bg-slate-900 border flex flex-col justify-between relative transition-all ${
              plan.isPopular
                ? 'border-blue-600 ring-2 ring-blue-500/20 shadow-2xl scale-105 z-10'
                : 'border-slate-200/80 dark:border-slate-800 shadow-xs hover:shadow-lg'
            }`}
          >
            {plan.isPopular && (
              <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-3.5 py-1 rounded-full text-[11px] font-black uppercase tracking-wider bg-blue-600 text-white shadow-md">
                Most Popular
              </span>
            )}

            <div className="space-y-6">
              <div className="space-y-1">
                <h3 className="text-lg font-black text-slate-900 dark:text-white">
                  {plan.name}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 min-h-[32px]">
                  {plan.description}
                </p>
              </div>

              <div className="flex items-baseline gap-1">
                <span className="text-4xl font-black text-slate-900 dark:text-white">
                  {plan.price}
                </span>
                <span className="text-xs text-slate-400">/{plan.period}</span>
              </div>

              <div className="space-y-3 pt-2">
                <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                  Included Features:
                </div>
                <ul className="space-y-2.5 text-xs text-slate-700 dark:text-slate-300">
                  {plan.features.map((feat, i) => (
                    <li key={i} className="flex items-start gap-2.5">
                      <Check className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="pt-8">
              <button
                onClick={plan.action}
                className={`w-full py-3 rounded-xl font-bold text-xs transition shadow-sm ${
                  plan.isPopular
                    ? 'bg-blue-600 hover:bg-blue-700 text-white shadow-blue-600/30'
                    : 'bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-900 dark:text-white'
                }`}
              >
                {plan.cta}
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Guarantee & Trust Badges */}
      <div className="p-6 rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200/80 dark:border-slate-800 flex flex-wrap items-center justify-around gap-6 text-center text-xs text-slate-600 dark:text-slate-400">
        <div className="flex items-center gap-2">
          <ShieldCheck className="w-5 h-5 text-emerald-500" />
          <span>14-Day Money-Back Guarantee</span>
        </div>
        <div className="flex items-center gap-2">
          <Award className="w-5 h-5 text-amber-500" />
          <span>Accredited LMS Digital Credentials</span>
        </div>
        <div className="flex items-center gap-2">
          <Zap className="w-5 h-5 text-blue-500" />
          <span>Instant Lifetime Access Activation</span>
        </div>
      </div>
    </div>
  );
};
