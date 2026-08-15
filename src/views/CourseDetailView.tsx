import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import {
  Star,
  Clock,
  BookOpen,
  Users,
  Award,
  CheckCircle2,
  Play,
  Heart,
  Share2,
  ChevronDown,
  ChevronUp,
  FileText,
  HelpCircle,
  ShieldCheck,
  ArrowRight
} from 'lucide-react';
import { ProgressBar } from '../components/ProgressBar';

export const CourseDetailView: React.FC = () => {
  const { courses, activeCourseId, currentUser, userProgress, enrollInCourse, toggleWishlist, navigateTo, showToast } = useApp();

  const [expandedModules, setExpandedModules] = useState<Record<string, boolean>>({
    'mod-js-1': true,
    'mod-react-1': true,
    'mod-py-1': true,
    'mod-fs-1': true,
    'mod-eng-1': true
  });

  const course = courses.find((c) => c.id === activeCourseId) || courses[0];
  const isEnrolled = currentUser?.enrolledCourseIds?.includes(course.id);
  const isWishlisted = currentUser?.wishlistCourseIds?.includes(course.id);
  const progress = userProgress[course.id]?.percentage || 0;

  const totalLessons = course.modules.reduce((acc, m) => acc + m.lessons.length, 0);
  const totalQuizzes = course.modules.reduce((acc, m) => acc + (m.quiz ? 1 : 0), 0) + (course.finalAssessmentQuizId ? 1 : 0);

  const toggleModule = (moduleId: string) => {
    setExpandedModules((prev) => ({ ...prev, [moduleId]: !prev[moduleId] }));
  };

  const handleShare = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      showToast('Course link copied to clipboard!', 'success');
    }
  };

  return (
    <div className="space-y-12 pb-20">
      {/* Top Hero Overview Banner */}
      <section className="bg-slate-900 text-white border-b border-slate-800 pt-10 pb-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Info Column */}
            <div className="lg:col-span-8 space-y-4">
              <div className="flex flex-wrap items-center gap-2 text-xs">
                <span className="px-2.5 py-1 rounded-md font-bold uppercase tracking-wider bg-blue-600 text-white">
                  {course.category}
                </span>
                <span className="px-2.5 py-1 rounded-md font-medium bg-slate-800 text-slate-300 border border-slate-700">
                  {course.difficulty}
                </span>
                <span className="text-slate-400">&bull;</span>
                <span className="text-blue-400 font-semibold">{course.subCategory}</span>
              </div>

              <h1 className="text-2xl sm:text-4xl font-black tracking-tight leading-tight text-white">
                {course.title}
              </h1>

              <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-3xl">
                {course.shortDescription}
              </p>

              {/* Course Meta Info */}
              <div className="flex flex-wrap items-center gap-5 text-xs text-slate-300 pt-2">
                <div className="flex items-center gap-1 text-amber-400 font-bold">
                  <Star className="w-4 h-4 fill-amber-400" />
                  <span>{course.rating}</span>
                  <span className="text-slate-400 font-normal">({course.reviewCount.toLocaleString()} reviews)</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Users className="w-4 h-4 text-slate-400" />
                  <span>{course.studentCount.toLocaleString()} students enrolled</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Clock className="w-4 h-4 text-slate-400" />
                  <span>{course.durationHours} Hours on-demand video</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <BookOpen className="w-4 h-4 text-slate-400" />
                  <span>{totalLessons} lessons &bull; {totalQuizzes} quizzes</span>
                </div>
              </div>

              {/* Instructor Lead */}
              <div className="flex items-center gap-3 pt-3">
                <img
                  src={course.instructor.avatar}
                  alt={course.instructor.name}
                  referrerPolicy="no-referrer"
                  className="w-10 h-10 rounded-full object-cover border-2 border-blue-500"
                />
                <div className="text-xs">
                  <div className="text-slate-400">Created & Taught by</div>
                  <div className="font-bold text-white text-sm">{course.instructor.name}</div>
                  <div className="text-slate-400">{course.instructor.title}</div>
                </div>
              </div>
            </div>

            {/* Right Card Placeholder on Mobile/Desktop */}
            <div className="lg:col-span-4">
              <div className="bg-slate-800/80 backdrop-blur-md rounded-2xl p-5 border border-slate-700 shadow-2xl space-y-4">
                <div className="relative rounded-xl overflow-hidden group aspect-video">
                  <img
                    src={course.thumbnail}
                    alt={course.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                    <button
                      onClick={() => {
                        const firstLesson = course.modules[0]?.lessons[0]?.id;
                        navigateTo('lesson-player', { courseId: course.id, lessonId: firstLesson });
                      }}
                      className="w-12 h-12 rounded-full bg-blue-600 text-white flex items-center justify-center shadow-lg hover:scale-110 transition-transform"
                    >
                      <Play className="w-5 h-5 fill-white ml-0.5" />
                    </button>
                  </div>
                  <div className="absolute bottom-2 left-2 text-[10px] bg-slate-900/80 px-2 py-0.5 rounded text-white font-medium">
                    Preview Classroom
                  </div>
                </div>

                <div className="flex items-baseline justify-between">
                  <div className="text-2xl font-black text-white">
                    {course.isPremium ? `$${course.price}` : <span className="text-emerald-400 font-bold">100% Free</span>}
                  </div>
                  <div className="text-xs text-slate-400">Full Lifetime LMS Access</div>
                </div>

                {isEnrolled ? (
                  <div className="space-y-3">
                    <ProgressBar progress={progress} showText height="h-2.5" />
                    <button
                      type="button"
                      onClick={() => {
                        const nextLesson = userProgress[course.id]?.lastAccessedLessonId || course.modules[0]?.lessons[0]?.id;
                        navigateTo('lesson-player', { courseId: course.id, lessonId: nextLesson });
                      }}
                      className="w-full py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm transition shadow-lg shadow-blue-600/30 flex items-center justify-center gap-2"
                    >
                      Resume Learning ({progress}%)
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => enrollInCourse(course.id)}
                    className="w-full py-3.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-black text-sm transition shadow-lg shadow-blue-600/30 flex items-center justify-center gap-2"
                  >
                    Enroll & Start Learning Now
                    <ArrowRight className="w-4 h-4" />
                  </button>
                )}

                <div className="flex items-center gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => toggleWishlist(course.id)}
                    className={`flex-1 py-2 px-3 rounded-xl border text-xs font-semibold flex items-center justify-center gap-1.5 transition ${
                      isWishlisted
                        ? 'border-rose-500 bg-rose-500/10 text-rose-400'
                        : 'border-slate-700 hover:bg-slate-700 text-slate-300'
                    }`}
                  >
                    <Heart className={`w-3.5 h-3.5 ${isWishlisted ? 'fill-rose-500' : ''}`} />
                    {isWishlisted ? 'Wishlisted' : 'Save to Wishlist'}
                  </button>
                  <button
                    type="button"
                    onClick={handleShare}
                    className="p-2 rounded-xl border border-slate-700 hover:bg-slate-700 text-slate-300 transition"
                    title="Share course"
                  >
                    <Share2 className="w-4 h-4" />
                  </button>
                </div>

                <div className="pt-3 border-t border-slate-700 space-y-2 text-xs text-slate-300">
                  {course.youtubePlaylistId && (
                    <div className="flex items-center gap-2 text-red-300 font-semibold">
                      <span className="w-4 h-4 rounded bg-red-600/30 flex items-center justify-center text-[10px] text-red-400">▶</span>
                      <span>Connected YouTube Continuous Curriculum Playlist</span>
                    </div>
                  )}
                  <div className="flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-emerald-400" />
                    <span>Official Certificate of Completion Included</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <FileText className="w-4 h-4 text-blue-400" />
                    <span>Comprehensive Reading Notes & Cheat Sheets</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <HelpCircle className="w-4 h-4 text-amber-400" />
                    <span>Module Checkpoints & Final Assessment</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Details Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-8 space-y-10">
          {/* 1. What You'll Learn */}
          <div className="p-6 sm:p-8 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-xs space-y-4">
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">
              What You'll Master in This Course
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              {course.learningObjectives.map((obj, i) => (
                <div key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                  <span>{obj}</span>
                </div>
              ))}
            </div>
          </div>

          {/* 2. Course Description & Philosophy */}
          <div className="p-6 sm:p-8 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-xs space-y-4">
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">
              Course Description & Overview
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed whitespace-pre-line">
              {course.description}
            </p>
          </div>

          {/* 3. Course Requirements */}
          <div className="p-6 sm:p-8 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-xs space-y-4">
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">
              Prerequisites & Requirements
            </h2>
            <ul className="space-y-2 text-xs sm:text-sm text-slate-600 dark:text-slate-300 list-disc list-inside">
              {course.requirements.map((req, i) => (
                <li key={i}>{req}</li>
              ))}
            </ul>
          </div>

          {/* 4. Complete Curriculum Breakdown */}
          <div className="p-6 sm:p-8 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-xs space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                  Course Curriculum
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  {course.modules.length} Modules &bull; {totalLessons} Lessons &bull; {course.durationHours}h Total Length
                </p>
              </div>
            </div>

            <div className="space-y-3">
              {course.modules.map((mod, modIdx) => {
                const isExpanded = !!expandedModules[mod.id];
                return (
                  <div
                    key={mod.id}
                    className="border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden bg-slate-50/50 dark:bg-slate-900/50"
                  >
                    <button
                      onClick={() => toggleModule(mod.id)}
                      className="w-full px-5 py-4 flex items-center justify-between text-left hover:bg-slate-100/60 dark:hover:bg-slate-800/60 transition"
                    >
                      <div className="space-y-0.5 pr-4">
                        <div className="text-sm font-bold text-slate-900 dark:text-white">
                          {mod.title}
                        </div>
                        <div className="text-xs text-slate-500 dark:text-slate-400">
                          {mod.lessons.length} Lessons {mod.quiz ? '• 1 Quiz' : ''} {mod.assignment ? '• 1 Assignment' : ''}
                        </div>
                      </div>
                      {isExpanded ? (
                        <ChevronUp className="w-5 h-5 text-slate-400" />
                      ) : (
                        <ChevronDown className="w-5 h-5 text-slate-400" />
                      )}
                    </button>

                    {isExpanded && (
                      <div className="px-5 pb-4 divide-y divide-slate-100 dark:divide-slate-800 border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
                        {mod.lessons.map((les) => (
                          <div
                            key={les.id}
                            onClick={() => {
                              navigateTo('lesson-player', { courseId: course.id, lessonId: les.id });
                            }}
                            className="py-3 flex items-center justify-between gap-4 cursor-pointer group hover:text-blue-600 transition"
                          >
                            <div className="flex items-center gap-3">
                              <Play className="w-4 h-4 text-slate-400 group-hover:text-blue-600 group-hover:scale-110 transition" />
                              <span className="text-xs font-semibold text-slate-800 dark:text-slate-200 group-hover:text-blue-600 dark:group-hover:text-blue-400">
                                {les.title}
                              </span>
                            </div>
                            <div className="flex items-center gap-3 text-xs text-slate-400 shrink-0">
                              <span className="hidden sm:inline px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-[10px] font-semibold text-slate-600 dark:text-slate-300">
                                Video + Notes
                              </span>
                              <span>{les.durationMinutes} min</span>
                            </div>
                          </div>
                        ))}

                        {mod.quiz && (
                          <div
                            onClick={() => navigateTo('quizzes', { courseId: course.id, quizId: mod.quiz?.id })}
                            className="py-3 flex items-center justify-between gap-4 cursor-pointer text-indigo-600 dark:text-indigo-400 hover:underline"
                          >
                            <div className="flex items-center gap-2.5 text-xs font-bold">
                              <HelpCircle className="w-4 h-4" />
                              <span>{mod.quiz.title}</span>
                            </div>
                            <span className="text-[10px] uppercase font-bold px-2 py-0.5 rounded bg-indigo-50 dark:bg-indigo-950/50">
                              Module Quiz ({mod.quiz.questions.length} Qs)
                            </span>
                          </div>
                        )}

                        {mod.assignment && (
                          <div
                            onClick={() => navigateTo('assignments', { courseId: course.id, assignmentId: mod.assignment?.id })}
                            className="py-3 flex items-center justify-between gap-4 cursor-pointer text-purple-600 dark:text-purple-400 hover:underline"
                          >
                            <div className="flex items-center gap-2.5 text-xs font-bold">
                              <FileText className="w-4 h-4" />
                              <span>{mod.assignment.title}</span>
                            </div>
                            <span className="text-[10px] uppercase font-bold px-2 py-0.5 rounded bg-purple-50 dark:bg-purple-950/50">
                              Practical Project
                            </span>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}

              {/* Final Assessment Item */}
              {course.finalAssessmentQuizId && (
                <div
                  onClick={() => navigateTo('quizzes', { courseId: course.id, quizId: course.finalAssessmentQuizId })}
                  className="p-4 rounded-xl border border-amber-300 dark:border-amber-700/60 bg-amber-50/50 dark:bg-amber-950/20 flex items-center justify-between cursor-pointer hover:bg-amber-50 dark:hover:bg-amber-950/40 transition"
                >
                  <div className="flex items-center gap-3">
                    <Award className="w-5 h-5 text-amber-600 dark:text-amber-400" />
                    <div>
                      <div className="text-xs font-bold text-amber-900 dark:text-amber-200">
                        Official Final Certification Assessment
                      </div>
                      <div className="text-[11px] text-amber-700 dark:text-amber-400">
                        Score 80%+ to unlock verified course certificate
                      </div>
                    </div>
                  </div>
                  <span className="px-3 py-1 text-xs font-bold rounded-lg bg-amber-600 text-white shadow-xs">
                    Take Final Exam
                  </span>
                </div>
              )}
            </div>
          </div>

          {/* 5. Instructor Bio */}
          <div className="p-6 sm:p-8 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-xs space-y-4">
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">
              About the Instructor
            </h2>
            <div className="flex flex-col sm:flex-row gap-4 items-start">
              <img
                src={course.instructor.avatar}
                alt={course.instructor.name}
                referrerPolicy="no-referrer"
                className="w-16 h-16 rounded-2xl object-cover border-2 border-blue-500 shrink-0"
              />
              <div className="space-y-1 text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                <h3 className="text-base font-bold text-slate-900 dark:text-white">
                  {course.instructor.name}
                </h3>
                <p className="text-blue-600 dark:text-blue-400 font-semibold text-xs">
                  {course.instructor.title}
                </p>
                <p className="leading-relaxed pt-1">{course.instructor.bio}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Sticky Sidebar Info Column */}
        <div className="lg:col-span-4 space-y-6">
          <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-xs space-y-4">
            <h3 className="font-bold text-sm text-slate-900 dark:text-white">
              Course Includes:
            </h3>
            <ul className="space-y-3 text-xs text-slate-600 dark:text-slate-300">
              <li className="flex items-center gap-2.5">
                <Clock className="w-4 h-4 text-blue-500 shrink-0" />
                <span>{course.durationHours} hours on-demand video</span>
              </li>
              <li className="flex items-center gap-2.5">
                <FileText className="w-4 h-4 text-indigo-500 shrink-0" />
                <span>Downloadable code notes & cheat sheets</span>
              </li>
              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                <span>Module knowledge check quizzes</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Award className="w-4 h-4 text-amber-500 shrink-0" />
                <span>Verifiable digital Certificate of Completion</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Users className="w-4 h-4 text-purple-500 shrink-0" />
                <span>Interactive student discussion community</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};
