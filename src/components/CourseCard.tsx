import React from 'react';
import { Course } from '../types';
import { useApp } from '../context/AppContext';
import { Star, Clock, BookOpen, Users, Heart, Award, ArrowRight } from 'lucide-react';
import { ProgressBar } from './ProgressBar';

interface CourseCardProps {
  course: Course;
  layout?: 'grid' | 'list';
}

export const CourseCard: React.FC<CourseCardProps> = ({ course, layout = 'grid' }) => {
  const { currentUser, userProgress, enrollInCourse, toggleWishlist, navigateTo } = useApp();

  const isEnrolled = currentUser?.enrolledCourseIds?.includes(course.id);
  const isWishlisted = currentUser?.wishlistCourseIds?.includes(course.id);
  const progress = userProgress[course.id]?.percentage || 0;

  const totalLessons = course.modules.reduce((acc, m) => acc + m.lessons.length, 0);

  const getDifficultyBadge = (difficulty: string) => {
    switch (difficulty) {
      case 'Beginner':
        return 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800';
      case 'Intermediate':
        return 'bg-blue-50 text-blue-700 dark:bg-blue-950/40 dark:text-blue-300 border-blue-200 dark:border-blue-800';
      case 'Advanced':
        return 'bg-purple-50 text-purple-700 dark:bg-purple-950/40 dark:text-purple-300 border-purple-200 dark:border-purple-800';
      default:
        return 'bg-slate-50 text-slate-700 dark:bg-slate-800 dark:text-slate-300 border-slate-200 dark:border-slate-700';
    }
  };

  const getCategoryBadge = (category: string) => {
    return category === 'programming'
      ? 'bg-indigo-600 text-white'
      : 'bg-emerald-600 text-white';
  };

  if (layout === 'list') {
    return (
      <div className="group bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 hover:border-blue-500/50 dark:hover:border-blue-500/50 shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col md:flex-row gap-5 p-4 sm:p-5">
        {/* Thumbnail */}
        <div className="relative w-full md:w-64 h-48 md:h-auto shrink-0 rounded-xl overflow-hidden">
          <img
            src={course.thumbnail}
            alt={course.title}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute top-3 left-3">
            <span className={`px-2.5 py-1 text-xs font-bold rounded-lg uppercase tracking-wider ${getCategoryBadge(course.category)}`}>
              {course.category}
            </span>
          </div>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              toggleWishlist(course.id);
            }}
            className="absolute top-3 right-3 p-2 rounded-full bg-slate-900/60 backdrop-blur-md text-white hover:bg-rose-600 transition shadow-sm"
          >
            <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-rose-500 text-rose-500' : ''}`} />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 flex flex-col justify-between">
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-2">
              <span className={`px-2 py-0.5 text-xs font-semibold rounded-md border ${getDifficultyBadge(course.difficulty)}`}>
                {course.difficulty}
              </span>
              <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">
                {course.subCategory}
              </span>
            </div>

            <h3
              onClick={() => navigateTo('course-details', { courseId: course.id })}
              className="text-lg font-bold text-slate-900 dark:text-white hover:text-blue-600 dark:hover:text-blue-400 transition cursor-pointer line-clamp-1"
            >
              {course.title}
            </h3>

            <p className="text-sm text-slate-600 dark:text-slate-300 line-clamp-2 mt-1.5 leading-relaxed">
              {course.shortDescription}
            </p>

            <div className="flex items-center gap-4 text-xs text-slate-500 dark:text-slate-400 mt-3">
              <div className="flex items-center gap-1 text-amber-500 font-bold">
                <Star className="w-3.5 h-3.5 fill-amber-400" />
                <span>{course.rating}</span>
                <span className="text-slate-400 font-normal">({course.reviewCount.toLocaleString()})</span>
              </div>
              <div className="flex items-center gap-1">
                <Clock className="w-3.5 h-3.5" />
                <span>{course.durationHours}h total</span>
              </div>
              <div className="flex items-center gap-1">
                <BookOpen className="w-3.5 h-3.5" />
                <span>{totalLessons} lessons</span>
              </div>
              <div className="flex items-center gap-1">
                <Users className="w-3.5 h-3.5" />
                <span>{course.studentCount.toLocaleString()} students</span>
              </div>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="pt-4 mt-3 border-t border-slate-100 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <img
                src={course.instructor.avatar}
                alt={course.instructor.name}
                referrerPolicy="no-referrer"
                className="w-7 h-7 rounded-full object-cover border border-slate-200 dark:border-slate-700"
              />
              <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                {course.instructor.name}
              </span>
            </div>

            {isEnrolled ? (
              <div className="flex items-center gap-3 w-full sm:w-auto">
                <div className="w-32 hidden sm:block">
                  <ProgressBar progress={progress} height="h-2" />
                </div>
                <button
                  type="button"
                  onClick={() => navigateTo('lesson-player', { courseId: course.id })}
                  className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs transition flex items-center gap-1.5 shadow-sm"
                >
                  Continue ({progress}%)
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-3">
                <div className="text-right">
                  <div className="text-sm font-black text-slate-900 dark:text-white">
                    {course.isPremium ? `$${course.price}` : <span className="text-emerald-600 font-bold">Free</span>}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => enrollInCourse(course.id)}
                  className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-blue-600 dark:bg-blue-600 dark:hover:bg-blue-700 text-white font-bold text-xs transition shadow-sm flex items-center gap-1"
                >
                  Enroll Now
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  // Grid Layout
  return (
    <div className="group bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 hover:border-blue-500/50 dark:hover:border-blue-500/50 shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col justify-between">
      {/* Thumbnail Header */}
      <div>
        <div className="relative w-full h-48 overflow-hidden">
          <img
            src={course.thumbnail}
            alt={course.title}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent" />

          <div className="absolute top-3 left-3 flex items-center gap-1.5">
            <span className={`px-2.5 py-1 text-[11px] font-bold rounded-lg uppercase tracking-wider ${getCategoryBadge(course.category)}`}>
              {course.category}
            </span>
            {course.certificateAvailable && (
              <span className="px-2 py-1 text-[11px] font-semibold rounded-lg bg-amber-500/90 text-white backdrop-blur-md flex items-center gap-1">
                <Award className="w-3 h-3" /> Certificate
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              toggleWishlist(course.id);
            }}
            className="absolute top-3 right-3 p-2 rounded-full bg-slate-900/60 backdrop-blur-md text-white hover:bg-rose-600 transition shadow-sm"
          >
            <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-rose-500 text-rose-500' : ''}`} />
          </button>

          <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-white text-xs font-medium">
            <span className={`px-2 py-0.5 rounded-md backdrop-blur-md bg-black/40 border border-white/20 text-[11px]`}>
              {course.difficulty}
            </span>
            <div className="flex items-center gap-1 text-amber-400 font-bold bg-black/40 backdrop-blur-md px-2 py-0.5 rounded-md border border-white/20">
              <Star className="w-3.5 h-3.5 fill-amber-400" />
              <span>{course.rating}</span>
            </div>
          </div>
        </div>

        {/* Content Body */}
        <div className="p-5">
          <div className="text-xs font-semibold text-blue-600 dark:text-blue-400 mb-1">
            {course.subCategory}
          </div>

          <h3
            onClick={() => navigateTo('course-details', { courseId: course.id })}
            className="font-bold text-base text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition cursor-pointer line-clamp-2 leading-snug mb-2"
          >
            {course.title}
          </h3>

          <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2 leading-relaxed mb-4">
            {course.shortDescription}
          </p>

          <div className="grid grid-cols-2 gap-2 text-xs text-slate-500 dark:text-slate-400 py-2.5 border-y border-slate-100 dark:border-slate-800">
            <div className="flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-slate-400" />
              <span>{course.durationHours} Hours</span>
            </div>
            <div className="flex items-center gap-1.5">
              <BookOpen className="w-3.5 h-3.5 text-slate-400" />
              <span>{totalLessons} Lessons</span>
            </div>
          </div>
        </div>
      </div>

      {/* Footer / Action */}
      <div className="px-5 pb-5 pt-1">
        {isEnrolled ? (
          <div className="space-y-2">
            <ProgressBar progress={progress} showText height="h-2" />
            <button
              type="button"
              onClick={() => navigateTo('lesson-player', { courseId: course.id })}
              className="w-full py-2.5 px-4 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs transition flex items-center justify-center gap-1.5 shadow-sm shadow-blue-600/20"
            >
              Resume Learning
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        ) : (
          <div className="flex items-center justify-between gap-3">
            <div>
              <div className="text-[11px] text-slate-400">Tuition</div>
              <div className="text-base font-black text-slate-900 dark:text-white">
                {course.isPremium ? `$${course.price}` : <span className="text-emerald-600 font-bold">Free</span>}
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => navigateTo('course-details', { courseId: course.id })}
                className="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 text-xs font-semibold transition"
              >
                Details
              </button>
              <button
                type="button"
                onClick={() => enrollInCourse(course.id)}
                className="px-3.5 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold transition shadow-sm shadow-blue-600/20 flex items-center gap-1"
              >
                Enroll
                <ArrowRight className="w-3 h-3" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
