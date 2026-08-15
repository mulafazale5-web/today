import React from 'react';
import { useApp } from '../context/AppContext';
import { GraduationCap, ShieldCheck, Mail, Phone, MapPin, ArrowRight, Github, Twitter, Linkedin, Youtube } from 'lucide-react';

export const Footer: React.FC = () => {
  const { navigateTo, setSearchFilters, showToast } = useApp();
  const [newsletterEmail, setNewsletterEmail] = React.useState('');

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (newsletterEmail) {
      showToast('Thank you for subscribing to Fazal e Mula Academy weekly tech & language digests!', 'success', 'Subscribed');
      setNewsletterEmail('');
    }
  };

  return (
    <footer className="bg-slate-950 text-slate-300 border-t border-slate-800/80 pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-slate-800/80">
          {/* Brand Column */}
          <div className="lg:col-span-2 space-y-4">
            <div
              onClick={() => navigateTo('home')}
              className="flex items-center gap-3 cursor-pointer group inline-flex"
            >
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-600 text-white flex items-center justify-center shadow-lg shadow-blue-500/20">
                <GraduationCap className="w-6 h-6" />
              </div>
              <div className="flex flex-col">
                <span className="font-black text-lg tracking-tight text-white">
                  Fazal e Mula Academy
                </span>
                <span className="text-[10px] tracking-widest uppercase font-bold text-blue-400 -mt-1">
                  Online LMS Platform
                </span>
              </div>
            </div>

            <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
              Empowering ambitious learners worldwide with industry-aligned programming tracks, English fluency masterclasses, interactive coding notes, quizzes, and verified digital certificates.
            </p>

            <div className="pt-2 flex items-center gap-3 text-slate-400">
              <a
                href="https://github.com"
                target="_blank"
                rel="noreferrer"
                className="w-8 h-8 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-center hover:text-white hover:border-slate-700 transition"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noreferrer"
                className="w-8 h-8 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-center hover:text-blue-400 hover:border-slate-700 transition"
              >
                <Twitter className="w-4 h-4" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                className="w-8 h-8 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-center hover:text-blue-500 hover:border-slate-700 transition"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noreferrer"
                className="w-8 h-8 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-center hover:text-rose-500 hover:border-slate-700 transition"
              >
                <Youtube className="w-4 h-4" />
              </a>
            </div>

            <div className="pt-2 flex items-center gap-2 text-xs text-emerald-400 font-medium">
              <ShieldCheck className="w-4 h-4" />
              <span>Accredited & ISO-aligned LMS Digital Credentials</span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">
              Programming Tracks
            </h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li>
                <button
                  onClick={() => {
                    setSearchFilters((prev) => ({ ...prev, category: 'programming' }));
                    navigateTo('courses');
                  }}
                  className="hover:text-blue-400 transition"
                >
                  Modern JavaScript (ES6+)
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    setSearchFilters((prev) => ({ ...prev, category: 'programming' }));
                    navigateTo('courses');
                  }}
                  className="hover:text-blue-400 transition"
                >
                  React 19 & Frontend
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    setSearchFilters((prev) => ({ ...prev, category: 'programming' }));
                    navigateTo('courses');
                  }}
                  className="hover:text-blue-400 transition"
                >
                  Python for Beginners
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    setSearchFilters((prev) => ({ ...prev, category: 'programming' }));
                    navigateTo('courses');
                  }}
                  className="hover:text-blue-400 transition"
                >
                  Full-Stack Web Bootcamp
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    setSearchFilters((prev) => ({ ...prev, category: 'programming' }));
                    navigateTo('courses');
                  }}
                  className="hover:text-blue-400 transition"
                >
                  Database & SQL Mastery
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    setSearchFilters((prev) => ({ ...prev, category: 'programming' }));
                    navigateTo('courses');
                  }}
                  className="hover:text-blue-400 transition"
                >
                  Git & GitHub Workflows
                </button>
              </li>
            </ul>
          </div>

          {/* English Tracks */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">
              English Masterclasses
            </h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li>
                <button
                  onClick={() => {
                    setSearchFilters((prev) => ({ ...prev, category: 'english' }));
                    navigateTo('courses');
                  }}
                  className="hover:text-emerald-400 transition"
                >
                  Spoken English & Fluency
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    setSearchFilters((prev) => ({ ...prev, category: 'english' }));
                    navigateTo('courses');
                  }}
                  className="hover:text-emerald-400 transition"
                >
                  English Grammar Mastery
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    setSearchFilters((prev) => ({ ...prev, category: 'english' }));
                    navigateTo('courses');
                  }}
                  className="hover:text-emerald-400 transition"
                >
                  Professional Email Writing
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    setSearchFilters((prev) => ({ ...prev, category: 'english' }));
                    navigateTo('courses');
                  }}
                  className="hover:text-emerald-400 transition"
                >
                  Vocabulary & Accent Training
                </button>
              </li>
              <li>
                <button onClick={() => navigateTo('resources')} className="hover:text-emerald-400 transition">
                  Free Worksheets & PDFs
                </button>
              </li>
              <li>
                <button onClick={() => navigateTo('verify-certificate')} className="hover:text-amber-400 transition font-medium">
                  Verify Student Certificate
                </button>
              </li>
            </ul>
          </div>

          {/* Academy Info & Newsletter */}
          <div className="space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">
              Academy Newsletter
            </h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              Get weekly code snippets, English vocabulary drills, and new course updates directly to your inbox.
            </p>
            <form onSubmit={handleSubscribe} className="space-y-2">
              <input
                type="email"
                required
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                placeholder="student@example.com"
                className="w-full px-3.5 py-2 text-xs rounded-xl bg-slate-900 border border-slate-800 text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 transition"
              />
              <button
                type="submit"
                className="w-full py-2 px-3 text-xs font-bold bg-blue-600 hover:bg-blue-700 text-white rounded-xl transition flex items-center justify-center gap-1.5 shadow-sm"
              >
                Join Newsletter
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </form>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div>
            &copy; {new Date().getFullYear()} <strong className="text-slate-400">Fazal e Mula Academy</strong>. All rights reserved. <span className="italic">"Learn Today. Build Tomorrow."</span>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <button onClick={() => navigateTo('about')} className="hover:text-slate-400 transition">
              About Us
            </button>
            <button onClick={() => navigateTo('contact')} className="hover:text-slate-400 transition">
              Contact
            </button>
            <button onClick={() => navigateTo('faq')} className="hover:text-slate-400 transition">
              FAQ
            </button>
            <button onClick={() => navigateTo('privacy')} className="hover:text-slate-400 transition">
              Privacy Policy
            </button>
            <button onClick={() => navigateTo('terms')} className="hover:text-slate-400 transition">
              Terms & Conditions
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
