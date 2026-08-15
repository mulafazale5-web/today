import React from 'react';
import { useApp } from '../context/AppContext';
import {
  GraduationCap,
  Award,
  Users,
  Code,
  Languages,
  CheckCircle,
  Globe,
  HeartHandshake
} from 'lucide-react';

export const AboutView: React.FC = () => {
  const { navigateTo } = useApp();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16">
      {/* Hero */}
      <div className="text-center space-y-4 max-w-3xl mx-auto">
        <div className="w-16 h-16 rounded-3xl bg-blue-600 text-white flex items-center justify-center mx-auto shadow-xl shadow-blue-500/20">
          <GraduationCap className="w-8 h-8" />
        </div>
        <h1 className="text-4xl sm:text-5xl font-black text-slate-900 dark:text-white tracking-tight">
          About Fazal e Mula Academy
        </h1>
        <p className="text-base text-slate-600 dark:text-slate-300 leading-relaxed">
          <strong className="text-blue-600 dark:text-blue-400">"Learn Today. Build Tomorrow."</strong> <br />
          We are dedicated to bridging the global digital skills gap by providing world-class, structured education in modern computer science and English language fluency.
        </p>
      </div>

      {/* Mission & Vision Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-xs space-y-3">
          <h2 className="text-xl font-black text-slate-900 dark:text-white flex items-center gap-2">
            <Globe className="w-5 h-5 text-blue-600" />
            Our Core Mission
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            To provide every aspiring learner—regardless of location or economic background—with rigorous, industry-grade programming curricula and conversational English mastery so they can thrive in modern careers.
          </p>
        </div>

        <div className="p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-xs space-y-3">
          <h2 className="text-xl font-black text-slate-900 dark:text-white flex items-center gap-2">
            <HeartHandshake className="w-5 h-5 text-indigo-600" />
            Our Teaching Philosophy
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            We believe passive video watching is not enough. True mastery requires active coding notes, immediate feedback checkpoint quizzes, practical capstone projects, and accredited verifiable certification.
          </p>
        </div>
      </div>

      {/* Leadership & Faculty */}
      <div className="space-y-8">
        <div className="text-center space-y-2">
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">
            Meet Academy Faculty & Mentors
          </h2>
          <p className="text-xs sm:text-sm text-slate-500">
            Passionate educators with decades of combined engineering and language teaching experience.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            {
              name: 'Prof. Fazal e Mula',
              role: 'Founder & Head of Programming',
              avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300&auto=format&fit=crop&q=80',
              bio: 'Former Senior Staff Engineer with 12+ years building distributed applications and mentoring junior developers.'
            },
            {
              name: 'Dr. Sarah Jenkins',
              role: 'Head of English & Communication',
              avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=300&auto=format&fit=crop&q=80',
              bio: 'Applied Linguistics PhD specializing in accent training, corporate presentation mastery, and EFL pedagogy.'
            },
            {
              name: 'Alex Rivera',
              role: 'Lead Full-Stack Instructor',
              avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&auto=format&fit=crop&q=80',
              bio: 'React and Node.js architect focused on microfrontends, web performance, and developer ergonomics.'
            },
            {
              name: 'Elena Rostova',
              role: 'Business English Specialist',
              avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=300&auto=format&fit=crop&q=80',
              bio: 'International corporate trainer with 8+ years coaching executives on cross-border negotiations and email communication.'
            }
          ].map((faculty, i) => (
            <div
              key={i}
              className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 text-center space-y-3 shadow-xs"
            >
              <img
                src={faculty.avatar}
                alt={faculty.name}
                referrerPolicy="no-referrer"
                className="w-20 h-20 rounded-full object-cover mx-auto border-2 border-blue-500"
              />
              <div>
                <h3 className="font-bold text-sm text-slate-900 dark:text-white">
                  {faculty.name}
                </h3>
                <p className="text-[11px] font-semibold text-blue-600 dark:text-blue-400">
                  {faculty.role}
                </p>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                {faculty.bio}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
