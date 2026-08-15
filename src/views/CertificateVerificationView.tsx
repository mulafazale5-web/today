import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import {
  ShieldCheck,
  Search,
  Award,
  CheckCircle2,
  XCircle,
  Calendar,
  User,
  BookOpen,
  Eye,
  ExternalLink,
  GraduationCap
} from 'lucide-react';
import { Certificate } from '../types';

export const CertificateVerificationView: React.FC = () => {
  const { certificates, viewCertificateModal } = useApp();
  const [searchCode, setSearchCode] = useState('');
  const [searched, setSearched] = useState(false);
  const [matchedCert, setMatchedCert] = useState<Certificate | null>(null);

  const sampleCodes = ['FMA-2026-JS-8942', 'FMA-2026-ENG-4410'];

  const handleVerify = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchCode.trim()) return;

    setSearched(true);
    const cleaned = searchCode.trim().toUpperCase();
    const found = certificates.find((c) => (c.verificationCode || c.id).toUpperCase() === cleaned);
    setMatchedCert(found || null);
  };

  const handleQuickTest = (code: string) => {
    setSearchCode(code);
    setSearched(true);
    const found = certificates.find((c) => (c.verificationCode || c.id).toUpperCase() === code.toUpperCase());
    setMatchedCert(found || null);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      {/* Header */}
      <div className="text-center space-y-3">
        <div className="w-16 h-16 rounded-3xl bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 flex items-center justify-center mx-auto border border-blue-200 dark:border-blue-800 shadow-lg shadow-blue-500/10">
          <ShieldCheck className="w-8 h-8" />
        </div>
        <h1 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white tracking-tight">
          Verify Student Certificate
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 max-w-lg mx-auto">
          Enter the unique 12-character credential ID found at the bottom of any official Fazal e Mula Academy certificate to verify its authenticity.
        </p>
      </div>

      {/* Verification Search Form */}
      <div className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-xl space-y-4">
        <form onSubmit={handleVerify} className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="w-5 h-5 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchCode}
              onChange={(e) => setSearchCode(e.target.value)}
              placeholder="e.g. FMA-JS-98421"
              className="w-full pl-12 pr-4 py-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white placeholder-slate-400 text-sm font-mono uppercase tracking-wider focus:outline-none focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500"
            />
          </div>
          <button
            type="submit"
            className="px-8 py-3.5 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white font-black text-sm shadow-lg shadow-blue-600/25 transition shrink-0"
          >
            Verify Credential
          </button>
        </form>

        <div className="flex flex-wrap items-center gap-2 pt-2 text-xs text-slate-500 dark:text-slate-400">
          <span>Try quick sample IDs:</span>
          {sampleCodes.map((code) => (
            <button
              key={code}
              type="button"
              onClick={() => handleQuickTest(code)}
              className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 font-mono text-[11px] text-blue-600 dark:text-blue-400 font-bold transition"
            >
              {code}
            </button>
          ))}
        </div>
      </div>

      {/* Result Display */}
      {searched && (
        matchedCert ? (
          <div className="p-8 rounded-3xl bg-emerald-50/60 dark:bg-emerald-950/20 border-2 border-emerald-500/40 shadow-xl space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-emerald-200 dark:border-emerald-900/60">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-emerald-500 text-white flex items-center justify-center shadow-lg shadow-emerald-500/20">
                  <CheckCircle2 className="w-7 h-7" />
                </div>
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-300">
                    Authentic Verified Credential
                  </span>
                  <h3 className="text-xl font-black text-slate-900 dark:text-white">
                    Certificate is Valid & Active
                  </h3>
                </div>
              </div>

              <button
                onClick={() => viewCertificateModal(matchedCert)}
                className="px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition flex items-center gap-2 self-start sm:self-auto shadow-sm"
              >
                <Eye className="w-4 h-4" />
                View Full Certificate
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-xs">
              <div className="space-y-1">
                <div className="text-slate-400 font-medium">Student Name</div>
                <div className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
                  <User className="w-4 h-4 text-blue-500" />
                  {matchedCert.studentName}
                </div>
              </div>

              <div className="space-y-1">
                <div className="text-slate-400 font-medium">Course Program</div>
                <div className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
                  <BookOpen className="w-4 h-4 text-indigo-500" />
                  {matchedCert.courseTitle}
                </div>
              </div>

              <div className="space-y-1">
                <div className="text-slate-400 font-medium">Issue Date</div>
                <div className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-emerald-500" />
                  {matchedCert.issueDate}
                </div>
              </div>

              <div className="space-y-1">
                <div className="text-slate-400 font-medium">Verification Credential ID</div>
                <div className="text-sm font-mono font-bold text-slate-900 dark:text-white flex items-center gap-2">
                  <Award className="w-4 h-4 text-amber-500" />
                  {matchedCert.verificationCode}
                </div>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-emerald-200 dark:border-emerald-900/60 flex items-center justify-between text-xs text-slate-600 dark:text-slate-300">
              <span>Issuing Body: <strong>Fazal e Mula Academy LMS Certification Board</strong></span>
              <span className="font-mono text-[11px] text-emerald-600 font-bold">Status: ACCREDITED</span>
            </div>
          </div>
        ) : (
          <div className="p-8 rounded-3xl bg-rose-50/60 dark:bg-rose-950/20 border-2 border-rose-500/40 text-center space-y-4">
            <div className="w-14 h-14 rounded-2xl bg-rose-500 text-white flex items-center justify-center mx-auto">
              <XCircle className="w-8 h-8" />
            </div>
            <div className="space-y-1">
              <h3 className="text-lg font-black text-slate-900 dark:text-white">
                No Certificate Found for ID "{searchCode}"
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 max-w-sm mx-auto">
                Please double-check the credential ID for typos. Verification IDs are formatted like <code>FMA-JS-XXXXX</code>.
              </p>
            </div>
          </div>
        )
      )}
    </div>
  );
};
