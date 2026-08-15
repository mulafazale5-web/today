import React from 'react';
import { useApp } from '../context/AppContext';
import { ProgressBar } from '../components/ProgressBar';
import {
  BarChart3,
  Award,
  CheckCircle2,
  Play,
  HelpCircle,
  FileText,
  Clock,
  ArrowRight
} from 'lucide-react';

export const ProgressView: React.FC = () => {
  const { currentUser, courses, userProgress, navigateTo } = useApp();

  const enrolledCourses = courses.filter((c) =>
    currentUser?.enrolledCourseIds?.includes(c.id)
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Header Banner */}
      <div className="p-8 rounded-3xl bg-gradient-to-r from-emerald-700 via-teal-700 to-slate-900 text-white shadow-xl space-y-2">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 text-xs font-semibold text-emerald-100">
          <BarChart3 className="w-3.5 h-3.5" />
          <span>Academic Analytics</span>
        </div>
        <h1 className="text-3xl font-black tracking-tight">Detailed Learning Progress</h1>
        <p className="text-xs sm:text-sm text-emerald-100 max-w-xl">
          Review your lesson milestones, quiz scores, project submissions, and certificate eligibility for each enrolled track.
        </p>
      </div>

      {/* Progress Cards per Course */}
      {enrolledCourses.length > 0 ? (
        <div className="space-y-6">
          {enrolledCourses.map((course) => {
            const progress = userProgress[course.id] || {
              courseId: course.id,
              userId: 'guest',
              completedLessons: [],
              lastAccessedAt: new Date().toISOString(),
              quizResults: {},
              assignmentSubmissions: {},
              finalAssessmentPassed: false,
              percentage: 0
            };

            const totalLessons = course.modules.reduce((acc, m) => acc + m.lessons.length, 0);
            const totalQuizzes = course.modules.filter((m) => !!m.quiz).length + (course.finalAssessmentQuizId ? 1 : 0);
            const quizzesTaken = Object.keys(progress.quizResults || {}).length;

            return (
              <div
                key={course.id}
                className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-xs space-y-6"
              >
                {/* Course Top Title & Progress Header */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase bg-blue-100 dark:bg-blue-900/60 text-blue-800 dark:text-blue-300">
                        {course.category}
                      </span>
                      <span className="text-xs text-slate-400">&bull;</span>
                      <span className="text-xs font-semibold text-slate-500">{course.difficulty}</span>
                    </div>
                    <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                      {course.title}
                    </h2>
                  </div>

                  <button
                    onClick={() => {
                      const nextLesson = progress.lastAccessedLessonId || course.modules[0]?.lessons[0]?.id;
                      navigateTo('lesson-player', { courseId: course.id, lessonId: nextLesson });
                    }}
                    className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-sm flex items-center gap-2 self-start md:self-auto shrink-0"
                  >
                    <Play className="w-3.5 h-3.5 fill-white" />
                    Resume Lessons
                  </button>
                </div>

                {/* Main Progress Bar */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-slate-700 dark:text-slate-300">
                      Overall Course Completion
                    </span>
                    <span className="font-bold text-emerald-600 dark:text-emerald-400">
                      {progress.percentage}% Completed
                    </span>
                  </div>
                  <ProgressBar progress={progress.percentage} height="h-3" />
                </div>

                {/* Detailed Module Milestones Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
                  <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800 space-y-1">
                    <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                      <CheckCircle2 className="w-4 h-4 text-blue-500" />
                      <span>Lessons Finished</span>
                    </div>
                    <div className="text-lg font-bold text-slate-900 dark:text-white">
                      {progress.completedLessons.length} / {totalLessons}
                    </div>
                  </div>

                  <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800 space-y-1">
                    <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                      <HelpCircle className="w-4 h-4 text-indigo-500" />
                      <span>Quizzes Passed</span>
                    </div>
                    <div className="text-lg font-bold text-slate-900 dark:text-white">
                      {quizzesTaken} / {totalQuizzes}
                    </div>
                  </div>

                  <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800 space-y-1">
                    <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                      <Award className="w-4 h-4 text-amber-500" />
                      <span>Certificate Status</span>
                    </div>
                    <div className="text-xs font-bold text-slate-900 dark:text-white">
                      {progress.percentage >= 100 ? (
                        <span className="text-emerald-600 dark:text-emerald-400">Unlocked & Verified</span>
                      ) : (
                        <span className="text-slate-500">Requires 100% Completion</span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Module by Module status */}
                <div className="space-y-2 pt-2 border-t border-slate-100 dark:border-slate-800">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                    Module Breakdown
                  </h4>
                  <div className="divide-y divide-slate-100 dark:divide-slate-800">
                    {course.modules.map((mod) => {
                      const completedInModule = mod.lessons.filter((l) =>
                        progress.completedLessons.includes(l.id)
                      ).length;
                      const modPercent = Math.round((completedInModule / mod.lessons.length) * 100);

                      return (
                        <div key={mod.id} className="py-2.5 flex items-center justify-between text-xs">
                          <div className="space-y-0.5">
                            <span className="font-semibold text-slate-800 dark:text-slate-200">
                              {mod.title}
                            </span>
                            <div className="text-[11px] text-slate-400">
                              {completedInModule} of {mod.lessons.length} lessons marked complete
                            </div>
                          </div>
                          <span className={`font-bold px-2 py-0.5 rounded-md text-[11px] ${
                            modPercent === 100
                              ? 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400'
                              : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
                          }`}>
                            {modPercent}%
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="p-12 text-center rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 space-y-4">
          <h3 className="text-base font-bold text-slate-900 dark:text-white">
            No Active Courses Tracked
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 max-w-sm mx-auto">
            Enroll in programming and English tracks to monitor real-time completion analytics.
          </p>
          <button
            onClick={() => navigateTo('courses')}
            className="px-5 py-2.5 rounded-xl bg-blue-600 text-white font-bold text-xs inline-flex items-center gap-1.5"
          >
            Explore Catalog <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      )}
    </div>
  );
};
