import React from 'react';
import { useApp } from '../context/AppContext';
import {
  Award,
  Download,
  Eye,
  ShieldCheck,
  Calendar,
  Share2,
  BookOpen,
  ArrowRight,
  Sparkles,
  Copy
} from 'lucide-react';

export const CertificatesView: React.FC = () => {
  const { certificates, viewCertificateModal, navigateTo, showToast } = useApp();

  const handleCopyCode = (code: string) => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(code);
      showToast(`Verification code ${code} copied to clipboard!`, 'success');
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Header Banner */}
      <div className="p-8 rounded-3xl bg-gradient-to-r from-amber-600 via-amber-700 to-slate-900 text-white shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md text-xs font-semibold text-amber-100">
            <Award className="w-3.5 h-3.5" />
            <span>Digital Credential Registry</span>
          </div>
          <h1 className="text-3xl font-black tracking-tight">
            My Course Certificates
          </h1>
          <p className="text-xs sm:text-sm text-amber-100 max-w-xl">
            Official certificates awarded by Fazal e Mula Academy upon passing course assessments and lesson requirements. Verifiable globally by employers and academic institutions.
          </p>
        </div>

        <button
          onClick={() => navigateTo('verify-certificate')}
          className="px-5 py-3 rounded-2xl bg-white text-slate-900 font-bold text-xs shadow-md hover:bg-amber-50 transition flex items-center gap-2 shrink-0 self-start md:self-auto"
        >
          <ShieldCheck className="w-4 h-4 text-emerald-600" />
          Verify Any Certificate
        </button>
      </div>

      {/* Certificates List */}
      {certificates.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {certificates.map((cert) => (
            <div
              key={cert.id}
              className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-xs hover:shadow-xl transition flex flex-col justify-between space-y-6 group"
            >
              <div className="space-y-4">
                <div className="flex items-start justify-between gap-2">
                  <div className="w-12 h-12 rounded-2xl bg-amber-50 dark:bg-amber-950/50 text-amber-600 dark:text-amber-400 flex items-center justify-center border border-amber-200 dark:border-amber-800 group-hover:scale-105 transition-transform">
                    <Award className="w-7 h-7" />
                  </div>
                  <span className="px-2.5 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 text-[10px] font-bold border border-emerald-200 dark:border-emerald-800 flex items-center gap-1">
                    <ShieldCheck className="w-3 h-3" /> Verified
                  </span>
                </div>

                <div className="space-y-1">
                  <h3 className="font-extrabold text-base text-slate-900 dark:text-white line-clamp-2">
                    {cert.courseTitle}
                  </h3>
                  <div className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>Issued on {cert.issueDate}</span>
                  </div>
                </div>

                <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800 space-y-1">
                  <div className="text-[10px] uppercase font-bold text-slate-400">
                    Verification Code
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono font-black text-slate-800 dark:text-slate-200 tracking-wider">
                      {cert.verificationCode || cert.id}
                    </span>
                    <button
                      onClick={() => handleCopyCode(cert.verificationCode || cert.id)}
                      className="text-slate-400 hover:text-blue-600 p-1"
                      title="Copy code"
                    >
                      <Copy className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>

              <div className="pt-2 flex items-center gap-2 border-t border-slate-100 dark:border-slate-800">
                <button
                  onClick={() => viewCertificateModal(cert)}
                  className="flex-1 py-2.5 px-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold transition flex items-center justify-center gap-1.5 shadow-xs"
                >
                  <Eye className="w-3.5 h-3.5" />
                  View Certificate
                </button>
                <button
                  onClick={() => viewCertificateModal(cert)}
                  className="p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300 transition"
                  title="Download Certificate PDF"
                >
                  <Download className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="p-12 text-center rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 space-y-4">
          <div className="w-16 h-16 rounded-full bg-amber-50 dark:bg-amber-950/40 text-amber-500 flex items-center justify-center mx-auto">
            <Award className="w-8 h-8" />
          </div>
          <h3 className="text-lg font-bold text-slate-900 dark:text-white">
            No Certificates Earned Yet
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 max-w-md mx-auto">
            Complete all lessons, pass your quizzes, and score at least 80% on the final course assessment to receive your official certificate.
          </p>
          <button
            onClick={() => navigateTo('courses')}
            className="px-5 py-2.5 rounded-xl bg-blue-600 text-white font-bold text-xs inline-flex items-center gap-1.5"
          >
            Explore Courses & Start Learning <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      )}
    </div>
  );
};
