import React, { useRef } from 'react';
import { Modal } from './Modal';
import { useApp } from '../context/AppContext';
import { Award, Download, Printer, CheckCircle, Share2, ExternalLink, ShieldCheck } from 'lucide-react';

export const CertificateModal: React.FC = () => {
  const { selectedCertificateToView, closeCertificateModal, showToast, navigateTo } = useApp();
  const certRef = useRef<HTMLDivElement>(null);

  if (!selectedCertificateToView) return null;

  const cert = selectedCertificateToView;

  const handlePrint = () => {
    window.print();
  };

  const handleDownloadPDF = () => {
    showToast(`Downloading Certificate PDF (${cert.id}.pdf)...`, 'success', 'Certificate Exported');
    // Create an automated simulated PDF trigger
    const element = document.createElement('a');
    const file = new Blob([
      `FAZAL E MULA ACADEMY - CERTIFICATE OF COMPLETION
--------------------------------------------------
Certificate ID: ${cert.id}
Student Name: ${cert.studentName}
Course: ${cert.courseTitle}
Instructor: ${cert.instructorName} (${cert.instructorTitle})
Issue Date: ${cert.issueDate}
Score: ${cert.completionScore}%
Verification Link: https://academy.fazalemula.edu/verify-certificate?id=${cert.id}
Platform: Fazal e Mula Academy
Status: Authenticated & Cryptographically Verified
`
    ], { type: 'text/plain' });
    element.href = URL.createObjectURL(file);
    element.download = `Certificate_${cert.id}.txt`;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  const handleShare = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(`https://academy.fazalemula.edu/verify-certificate?id=${cert.id}`);
      showToast('Certificate verification link copied to clipboard!', 'success', 'Link Copied');
    }
  };

  return (
    <Modal
      isOpen={!!selectedCertificateToView}
      onClose={closeCertificateModal}
      maxWidth="max-w-4xl"
    >
      <div className="flex flex-col gap-6">
        {/* Certificate Preview Frame with printable classes */}
        <div
          ref={certRef}
          className="relative bg-gradient-to-br from-amber-50/40 via-white to-amber-50/30 dark:from-slate-900 dark:via-slate-900 dark:to-slate-800 p-8 sm:p-12 rounded-2xl border-8 border-double border-amber-600/40 dark:border-amber-500/30 shadow-2xl text-center overflow-hidden"
        >
          {/* Subtle Background Watermark */}
          <div className="absolute inset-0 flex items-center justify-center opacity-4 pointer-events-none select-none">
            <Award className="w-96 h-96 text-amber-900 dark:text-amber-100" />
          </div>

          {/* Top Academy Crest Header */}
          <div className="relative z-10 flex flex-col items-center justify-center mb-6">
            <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-amber-600 to-yellow-500 text-white flex items-center justify-center shadow-lg shadow-amber-500/20 mb-3 border-2 border-amber-200">
              <Award className="w-9 h-9" />
            </div>
            <div className="text-xs uppercase tracking-[0.25em] font-bold text-amber-700 dark:text-amber-400">
              Fazal e Mula Academy
            </div>
            <div className="text-2xl sm:text-3xl font-serif font-black tracking-tight text-slate-900 dark:text-white mt-1">
              Certificate of Completion
            </div>
            <div className="h-0.5 w-24 bg-gradient-to-r from-transparent via-amber-500 to-transparent mt-3" />
          </div>

          {/* Body Content */}
          <div className="relative z-10 space-y-4 my-6">
            <p className="text-sm font-medium text-slate-500 dark:text-slate-400 italic">
              This certificate is proudly presented to
            </p>
            <div className="text-2xl sm:text-4xl font-serif font-bold text-slate-900 dark:text-amber-200 tracking-wide underline decoration-amber-400/50 decoration-1 underline-offset-8">
              {cert.studentName}
            </div>
            <p className="text-sm text-slate-600 dark:text-slate-300 max-w-lg mx-auto leading-relaxed pt-2">
              for successfully completing all required video lectures, interactive reading notes, module quizzes, practical assignments, and final assessment for
            </p>
            <div className="text-xl sm:text-2xl font-bold text-blue-700 dark:text-blue-400 max-w-xl mx-auto px-4 py-2 bg-blue-50/50 dark:bg-blue-950/30 rounded-xl border border-blue-200/50 dark:border-blue-800/50">
              {cert.courseTitle}
            </div>
          </div>

          {/* Signatures and Verification Footer */}
          <div className="relative z-10 pt-8 mt-6 border-t border-slate-200/80 dark:border-slate-800 grid grid-cols-1 sm:grid-cols-3 gap-6 items-end">
            <div className="text-left">
              <div className="font-serif italic text-lg text-slate-800 dark:text-slate-200 border-b border-slate-400/40 pb-1 inline-block">
                {cert.instructorName}
              </div>
              <div className="text-xs font-semibold text-slate-500 dark:text-slate-400 mt-1">
                {cert.instructorTitle}
              </div>
              <div className="text-[11px] text-slate-400">Lead Course Instructor</div>
            </div>

            {/* Official Digital Seal */}
            <div className="flex flex-col items-center justify-center">
              <div className="w-20 h-20 rounded-full border-2 border-dashed border-amber-600 dark:border-amber-400 flex flex-col items-center justify-center p-1 bg-amber-50/60 dark:bg-slate-800 shadow-inner">
                <ShieldCheck className="w-7 h-7 text-amber-600 dark:text-amber-400" />
                <span className="text-[9px] font-bold text-amber-800 dark:text-amber-300 uppercase tracking-tighter">
                  Verified Grade
                </span>
                <span className="text-[10px] font-black text-slate-800 dark:text-white">
                  {cert.completionScore}% Score
                </span>
              </div>
            </div>

            <div className="text-right sm:text-right">
              <div className="text-xs font-bold text-slate-700 dark:text-slate-300">
                Date: <span className="font-normal text-slate-500 dark:text-slate-400">{cert.issueDate}</span>
              </div>
              <div className="text-xs font-mono font-semibold text-blue-600 dark:text-blue-400 mt-1">
                ID: {cert.id}
              </div>
              <div className="text-[10px] text-emerald-600 dark:text-emerald-400 flex items-center justify-end gap-1 mt-0.5">
                <CheckCircle className="w-3 h-3" /> Digitally Authenticated
              </div>
            </div>
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
          <div className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-emerald-500" />
            Public Verification Code: <span className="font-mono font-bold text-slate-800 dark:text-white">{cert.id}</span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => {
                closeCertificateModal();
                navigateTo('verify-certificate');
              }}
              className="px-3.5 py-2 rounded-xl text-xs font-semibold border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 transition flex items-center gap-1.5"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              Verify Online
            </button>
            <button
              onClick={handleShare}
              className="px-3.5 py-2 rounded-xl text-xs font-semibold border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 transition flex items-center gap-1.5"
            >
              <Share2 className="w-3.5 h-3.5" />
              Share
            </button>
            <button
              onClick={handlePrint}
              className="px-3.5 py-2 rounded-xl text-xs font-semibold border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 transition flex items-center gap-1.5"
            >
              <Printer className="w-3.5 h-3.5" />
              Print
            </button>
            <button
              onClick={handleDownloadPDF}
              className="px-4 py-2 rounded-xl text-xs font-bold bg-blue-600 hover:bg-blue-700 text-white transition flex items-center gap-1.5 shadow-md shadow-blue-600/20"
            >
              <Download className="w-3.5 h-3.5" />
              Download PDF
            </button>
          </div>
        </div>
      </div>
    </Modal>
  );
};
