import React from 'react';
import { useApp } from '../context/AppContext';
import { CourseCard } from '../components/CourseCard';
import { ProgressBar } from '../components/ProgressBar';
import {
  GraduationCap,
  BookOpen,
  CheckCircle2,
  Clock,
  Award,
  Play,
  ArrowRight,
  TrendingUp,
  FileText,
  Calendar,
  Sparkles,
  Layers
} from 'lucide-react';

export const StudentDashboardView: React.FC = () => {
  const {
    currentUser,
    courses,
    userProgress,
    certificates,
    studentNotes,
    navigateTo,
    viewCertificateModal
  } = useApp();

  const enrolledCourses = courses.filter((c) =>
    currentUser?.enrolledCourseIds?.includes(c.id)
  );

  // Compute total lessons completed across all courses
  const totalCompletedLessons = Object.values(userProgress).reduce(
    (acc, p) => acc + (p.completedLessons?.length || 0),
    0
  );

  // In-progress courses
  const inProgressCourses = enrolledCourses.filter((c) => {
    const prog = userProgress[c.id]?.percentage || 0;
    return prog < 100;
  });

  const lastActiveCourse = enrolledCourses[0] || courses[0];
  const lastActiveProgress = userProgress[lastActiveCourse.id]?.percentage || 0;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-10">
      {/* 1. Welcome & Greeting Banner */}
      <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-blue-700 via-indigo-700 to-slate-900 text-white shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md text-xs font-semibold text-blue-100">
            <Sparkles className="w-3.5 h-3.5 text-amber-300" />
            <span>Welcome back, {currentUser?.name || 'Student'}!</span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-black tracking-tight">
            Student Learning Dashboard
          </h1>
          <p className="text-xs sm:text-sm text-blue-100 max-w-xl">
            Track your course milestones, pick up exactly where you left off, and manage your certificates & notes in one unified hub.
          </p>
        </div>

        {/* Quick Resume Card */}
        {lastActiveCourse && (
          <div className="p-4 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 text-white space-y-3 w-full md:w-80 shrink-0">
            <div className="text-[11px] font-bold uppercase tracking-wider text-blue-200">
              Continue Where You Stopped
            </div>
            <div className="font-bold text-xs line-clamp-1">{lastActiveCourse.title}</div>
            <ProgressBar progress={lastActiveProgress} height="h-2" />
            <button
              onClick={() => {
                const nextLesson = userProgress[lastActiveCourse.id]?.lastAccessedLessonId || lastActiveCourse.modules[0]?.lessons[0]?.id;
                navigateTo('lesson-player', { courseId: lastActiveCourse.id, lessonId: nextLesson });
              }}
              className="w-full py-2 px-3 rounded-xl bg-white hover:bg-blue-50 text-slate-900 text-xs font-bold transition flex items-center justify-center gap-1.5 shadow-sm"
            >
              <Play className="w-3.5 h-3.5 fill-slate-900" />
              Resume Lesson
            </button>
          </div>
        )}
      </div>

      {/* 2. Key Metrics Bar */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-xs flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 flex items-center justify-center shrink-0">
            <BookOpen className="w-6 h-6" />
          </div>
          <div>
            <div className="text-2xl font-black text-slate-900 dark:text-white">
              {enrolledCourses.length}
            </div>
            <div className="text-xs text-slate-500 dark:text-slate-400 font-medium">
              Enrolled Courses
            </div>
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-xs flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0">
            <CheckCircle2 className="w-6 h-6" />
          </div>
          <div>
            <div className="text-2xl font-black text-slate-900 dark:text-white">
              {totalCompletedLessons}
            </div>
            <div className="text-xs text-slate-500 dark:text-slate-400 font-medium">
              Lessons Completed
            </div>
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-xs flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-amber-50 dark:bg-amber-950/60 text-amber-600 dark:text-amber-400 flex items-center justify-center shrink-0">
            <Award className="w-6 h-6" />
          </div>
          <div>
            <div className="text-2xl font-black text-slate-900 dark:text-white">
              {certificates.length}
            </div>
            <div className="text-xs text-slate-500 dark:text-slate-400 font-medium">
              Earned Certificates
            </div>
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-xs flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 flex items-center justify-center shrink-0">
            <FileText className="w-6 h-6" />
          </div>
          <div>
            <div className="text-2xl font-black text-slate-900 dark:text-white">
              {studentNotes.length}
            </div>
            <div className="text-xs text-slate-500 dark:text-slate-400 font-medium">
              Saved Lesson Notes
            </div>
          </div>
        </div>
      </div>

      {/* 3. In-Progress Courses Carousel / Section */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Layers className="w-5 h-5 text-blue-600" />
            In-Progress Learning Tracks
          </h2>
          <button
            onClick={() => navigateTo('my-courses')}
            className="text-xs font-bold text-blue-600 dark:text-blue-400 hover:underline flex items-center gap-1"
          >
            View all ({enrolledCourses.length}) <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {inProgressCourses.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {inProgressCourses.slice(0, 3).map((course) => (
              <CourseCard key={course.id} course={course} />
            ))}
          </div>
        ) : (
          <div className="p-8 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 text-center space-y-3">
            <p className="text-xs text-slate-500 dark:text-slate-400">
              You haven't enrolled in any active courses yet.
            </p>
            <button
              onClick={() => navigateTo('courses')}
              className="px-4 py-2 rounded-xl bg-blue-600 text-white font-bold text-xs"
            >
              Browse Catalog
            </button>
          </div>
        )}
      </div>

      {/* 4. Recent Certificates & Quick Notes Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Recent Certificates Box */}
        <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-base text-slate-900 dark:text-white flex items-center gap-2">
              <Award className="w-5 h-5 text-amber-500" />
              Recent Certificates
            </h3>
            <button
              onClick={() => navigateTo('certificates')}
              className="text-xs font-bold text-amber-600 dark:text-amber-400 hover:underline"
            >
              View All
            </button>
          </div>

          {certificates.length > 0 ? (
            <div className="space-y-3">
              {certificates.slice(0, 2).map((cert) => (
                <div
                  key={cert.id}
                  className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800 flex items-center justify-between gap-4"
                >
                  <div className="space-y-0.5">
                    <div className="text-xs font-bold text-slate-900 dark:text-white line-clamp-1">
                      {cert.courseTitle}
                    </div>
                    <div className="text-[11px] text-slate-400">
                      Issued: {cert.issueDate} &bull; ID: {cert.verificationCode || cert.id}
                    </div>
                  </div>
                  <button
                    onClick={() => viewCertificateModal(cert)}
                    className="px-3 py-1.5 rounded-lg bg-blue-600 text-white text-xs font-bold shrink-0 hover:bg-blue-700 transition"
                  >
                    View
                  </button>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-6 text-xs text-slate-400">
              No certificates earned yet. Pass a final course assessment to claim your first credential!
            </div>
          )}
        </div>

        {/* Recent Notes Box */}
        <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-base text-slate-900 dark:text-white flex items-center gap-2">
              <FileText className="w-5 h-5 text-blue-500" />
              My Saved Notes
            </h3>
            <button
              onClick={() => navigateTo('notes')}
              className="text-xs font-bold text-blue-600 dark:text-blue-400 hover:underline"
            >
              Open Notebook
            </button>
          </div>

          {studentNotes.length > 0 ? (
            <div className="space-y-3">
              {studentNotes.slice(0, 2).map((note) => (
                <div
                  key={note.id}
                  onClick={() => navigateTo('notes')}
                  className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800 space-y-1 cursor-pointer hover:border-blue-500/40 transition"
                >
                  <div className="text-xs font-bold text-slate-900 dark:text-white line-clamp-1">
                    {note.title}
                  </div>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 line-clamp-2">
                    {note.content}
                  </p>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-6 text-xs text-slate-400">
              No notes saved yet. Open any lesson and write in your personal notebook!
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
