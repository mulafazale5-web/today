import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import {
  FileCode2,
  CheckCircle,
  Clock,
  Send,
  Upload,
  Link,
  BookOpen,
  AlertCircle,
  FileCheck
} from 'lucide-react';

export const AssignmentView: React.FC = () => {
  const { courses, activeCourseId, activeAssignmentId, submitAssignment, userProgress, navigateTo, showToast } = useApp();

  const course = courses.find((c) => c.id === activeCourseId) || courses[0];

  // Find assignment in course modules
  let assignment = null;
  for (const mod of course.modules) {
    if (mod.assignment && mod.assignment.id === activeAssignmentId) {
      assignment = mod.assignment;
      break;
    }
  }

  // Fallback assignment
  const currentAssignment = assignment || {
    id: activeAssignmentId || 'asg-fallback',
    title: `${course.title} Capstone Project`,
    description: 'Implement a complete, production-ready solution implementing all core concepts taught in this curriculum track.',
    instructions: [
      'Set up a structured GitHub repository with a clear README.md documentation file.',
      'Implement all functional criteria and error handling guidelines.',
      'Write clean, modular, and self-documenting code.',
      'Deploy your project to a public host (e.g. Vercel, GitHub Pages, or Cloud) or provide clear runnable instructions.'
    ],
    rubric: [
      { criterion: 'Functional Execution & Requirements', points: 40 },
      { criterion: 'Code Quality, Modularity & Best Practices', points: 30 },
      { criterion: 'Documentation, Presentation & Clarity', points: 30 }
    ],
    dueDate: 'Ongoing Flexible Schedule'
  };

  const existingSubmission = userProgress[course.id]?.assignmentSubmissions?.[currentAssignment.id];

  const [repoUrl, setRepoUrl] = useState(existingSubmission?.repoUrl || '');
  const [demoUrl, setDemoUrl] = useState(existingSubmission?.demoUrl || '');
  const [notes, setNotes] = useState(existingSubmission?.notes || '');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!repoUrl.trim() && !notes.trim()) {
      showToast('Please provide your repository link or project notes', 'warning');
      return;
    }

    setIsSubmitting(true);
    setTimeout(() => {
      submitAssignment(course.id, currentAssignment.id, repoUrl, demoUrl, notes);
      setIsSubmitting(false);
      showToast('Assignment submitted successfully for instructor review!', 'success', 'Project Submitted');
    }, 600);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10 space-y-8">
      {/* Header Banner */}
      <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-purple-800 to-indigo-900 text-white shadow-lg space-y-3">
        <div className="flex items-center gap-2 text-xs text-purple-200">
          <BookOpen className="w-3.5 h-3.5" />
          <span>{course.title}</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-black tracking-tight">
          {currentAssignment.title}
        </h1>
        <p className="text-xs sm:text-sm text-purple-100/90 leading-relaxed max-w-2xl">
          {currentAssignment.description}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Column: Instructions & Rubric */}
        <div className="lg:col-span-7 space-y-6">
          {/* Instructions */}
          <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-xs space-y-4">
            <h2 className="text-sm font-bold uppercase tracking-wider text-slate-900 dark:text-white flex items-center gap-2">
              <FileCheck className="w-4 h-4 text-indigo-600" />
              Project Guidelines & Tasks
            </h2>
            <ul className="space-y-2.5 text-xs sm:text-sm text-slate-600 dark:text-slate-300">
              {currentAssignment.instructions.map((ins, i) => (
                <li key={i} className="flex items-start gap-2.5">
                  <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                  <span>{ins}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Rubric Breakdown */}
          <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-xs space-y-4">
            <h2 className="text-sm font-bold uppercase tracking-wider text-slate-900 dark:text-white">
              Evaluation Rubric (100 Points Total)
            </h2>
            <div className="divide-y divide-slate-100 dark:divide-slate-800 text-xs">
              {currentAssignment.rubric.map((r, i) => (
                <div key={i} className="py-2.5 flex items-center justify-between">
                  <span className="text-slate-700 dark:text-slate-300 font-medium">{r.criterion}</span>
                  <span className="px-2.5 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 font-bold">
                    {r.points} pts
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Submission Form */}
        <div className="lg:col-span-5 space-y-6">
          <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-xs space-y-4">
            <h2 className="text-sm font-bold text-slate-900 dark:text-white">
              Submit Your Project
            </h2>

            {existingSubmission && (
              <div className="p-3.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-xs text-emerald-800 dark:text-emerald-300 flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Submitted on {new Date(existingSubmission.submittedAt).toLocaleDateString()}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  GitHub / Repository Link *
                </label>
                <div className="relative">
                  <Link className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="url"
                    value={repoUrl}
                    onChange={(e) => setRepoUrl(e.target.value)}
                    placeholder="https://github.com/username/project"
                    className="w-full pl-9 pr-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-indigo-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Live Preview URL (Optional)
                </label>
                <div className="relative">
                  <Link className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="url"
                    value={demoUrl}
                    onChange={(e) => setDemoUrl(e.target.value)}
                    placeholder="https://my-demo-app.vercel.app"
                    className="w-full pl-9 pr-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-indigo-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Submission Notes & Implementation Details
                </label>
                <textarea
                  rows={4}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Describe your design choices, key architectural highlights, or instructions to run..."
                  className="w-full p-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-indigo-500"
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shadow-md shadow-indigo-600/20 transition flex items-center justify-center gap-2"
              >
                <Send className="w-4 h-4" />
                {existingSubmission ? 'Update Project Submission' : 'Submit for Grading'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};
