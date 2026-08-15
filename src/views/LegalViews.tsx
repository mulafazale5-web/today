import React from 'react';
import { ShieldCheck, FileText, ArrowLeft } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const PrivacyPolicyView: React.FC = () => {
  const { navigateTo } = useApp();

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
      <button
        onClick={() => navigateTo('home')}
        className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-blue-600 transition"
      >
        <ArrowLeft className="w-4 h-4" /> Return to Home
      </button>

      <div className="p-8 sm:p-10 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-xs space-y-6">
        <div className="flex items-center gap-3">
          <div className="p-3 rounded-2xl bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">
              Privacy Policy
            </h1>
            <p className="text-xs text-slate-400">Last updated: January 2026</p>
          </div>
        </div>

        <div className="space-y-4 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
          <p>
            At <strong>Fazal e Mula Academy</strong> ("we", "our", or "us"), we prioritize the privacy and security of our students and educators. This Privacy Policy details how we collect, handle, and safeguard your learning data.
          </p>

          <h3 className="text-base font-bold text-slate-900 dark:text-white pt-2">
            1. Information We Collect
          </h3>
          <p>
            When registering, enrolling in courses, submitting quizzes, or claiming certificates, we collect:
          </p>
          <ul className="list-disc list-inside space-y-1 pl-2">
            <li>Student Profile Information (Name, email address, bio, profile photo).</li>
            <li>Academic Progress Records (Completed lessons, quiz scores, project submission links).</li>
            <li>Verified Credential Identifiers (Unique certificate hashes and issue timestamps).</li>
            <li>Student Notes (Saved in your personal notebook hub).</li>
          </ul>

          <h3 className="text-base font-bold text-slate-900 dark:text-white pt-2">
            2. How We Use Information
          </h3>
          <p>
            Your information is used strictly to provide uninterrupted LMS services, track your learning milestones, issue verifiably authentic completion certificates, and deliver academic notifications.
          </p>

          <h3 className="text-base font-bold text-slate-900 dark:text-white pt-2">
            3. Data Protection & Security
          </h3>
          <p>
            We never sell student data to third-party advertising brokers. All user progress and notes are encrypted at rest and in transit.
          </p>
        </div>
      </div>
    </div>
  );
};

export const TermsView: React.FC = () => {
  const { navigateTo } = useApp();

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
      <button
        onClick={() => navigateTo('home')}
        className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-blue-600 transition"
      >
        <ArrowLeft className="w-4 h-4" /> Return to Home
      </button>

      <div className="p-8 sm:p-10 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-xs space-y-6">
        <div className="flex items-center gap-3">
          <div className="p-3 rounded-2xl bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400">
            <FileText className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">
              Terms & Conditions
            </h1>
            <p className="text-xs text-slate-400">Last updated: January 2026</p>
          </div>
        </div>

        <div className="space-y-4 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
          <p>
            Welcome to <strong>Fazal e Mula Academy</strong>. By accessing our platform, participating in course tracks, taking assessments, or downloading study materials, you agree to comply with the following academic code of conduct.
          </p>

          <h3 className="text-base font-bold text-slate-900 dark:text-white pt-2">
            1. Academic Integrity & Honest Assessment
          </h3>
          <p>
            Quizzes and capstone project submissions must represent the student’s own authentic work. Plagiarized submissions or automated quiz cheating will result in certificate revocation.
          </p>

          <h3 className="text-base font-bold text-slate-900 dark:text-white pt-2">
            2. Intellectual Property & Course Materials
          </h3>
          <p>
            All video lectures, interactive reading notes, downloadable PDF cheat sheets, and curriculum frameworks are the intellectual property of Fazal e Mula Academy. Students are granted personal, non-commercial licenses to view and study the materials.
          </p>

          <h3 className="text-base font-bold text-slate-900 dark:text-white pt-2">
            3. Digital Certificates Verification
          </h3>
          <p>
            Certificates issued with valid verification codes remain permanently verifiable on our public credential registry as long as the student maintains compliance with Academy standards.
          </p>
        </div>
      </div>
    </div>
  );
};
