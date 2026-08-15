import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { CourseCard } from '../components/CourseCard';
import { BookOpen, CheckCircle, Clock, Heart, ArrowRight } from 'lucide-react';

export const MyCoursesView: React.FC = () => {
  const { currentUser, courses, userProgress, navigateTo } = useApp();
  const [filterTab, setFilterTab] = useState<'all' | 'in_progress' | 'completed' | 'wishlist'>('all');

  const enrolledCourses = courses.filter((c) => currentUser?.enrolledCourseIds?.includes(c.id));
  const wishlistCourses = courses.filter((c) => currentUser?.wishlistCourseIds?.includes(c.id));

  const displayedCourses = enrolledCourses.filter((course) => {
    const progress = userProgress[course.id]?.percentage || 0;
    if (filterTab === 'in_progress') return progress < 100;
    if (filterTab === 'completed') return progress >= 100;
    return true; // 'all'
  });

  const finalCourses = filterTab === 'wishlist' ? wishlistCourses : displayedCourses;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Header Banner */}
      <div className="p-8 rounded-3xl bg-gradient-to-r from-blue-700 via-indigo-700 to-slate-900 text-white shadow-xl space-y-2">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 text-xs font-semibold text-blue-100">
          <BookOpen className="w-3.5 h-3.5" />
          <span>My Enrolled Academics</span>
        </div>
        <h1 className="text-3xl font-black tracking-tight">My Courses & Learning Tracks</h1>
        <p className="text-xs sm:text-sm text-blue-100 max-w-xl">
          Manage your enrolled programs, track your progress status, and quickly jump back into active lessons.
        </p>
      </div>

      {/* Filter Tabs */}
      <div className="flex flex-wrap items-center gap-2 border-b border-slate-200 dark:border-slate-800 pb-3">
        <button
          onClick={() => setFilterTab('all')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition ${
            filterTab === 'all'
              ? 'bg-blue-600 text-white'
              : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
          }`}
        >
          All Enrolled ({enrolledCourses.length})
        </button>
        <button
          onClick={() => setFilterTab('in_progress')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition flex items-center gap-1.5 ${
            filterTab === 'in_progress'
              ? 'bg-blue-600 text-white'
              : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
          }`}
        >
          <Clock className="w-3.5 h-3.5" />
          In Progress ({enrolledCourses.filter((c) => (userProgress[c.id]?.percentage || 0) < 100).length})
        </button>
        <button
          onClick={() => setFilterTab('completed')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition flex items-center gap-1.5 ${
            filterTab === 'completed'
              ? 'bg-blue-600 text-white'
              : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
          }`}
        >
          <CheckCircle className="w-3.5 h-3.5" />
          Completed ({enrolledCourses.filter((c) => (userProgress[c.id]?.percentage || 0) >= 100).length})
        </button>
        <button
          onClick={() => setFilterTab('wishlist')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition flex items-center gap-1.5 ${
            filterTab === 'wishlist'
              ? 'bg-blue-600 text-white'
              : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
          }`}
        >
          <Heart className="w-3.5 h-3.5" />
          Wishlist ({wishlistCourses.length})
        </button>
      </div>

      {/* Courses Grid */}
      {finalCourses.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {finalCourses.map((course) => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>
      ) : (
        <div className="p-12 text-center rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 space-y-4">
          <h3 className="text-base font-bold text-slate-900 dark:text-white">
            No courses in this category
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 max-w-sm mx-auto">
            Explore our curriculum to start learning programming and English fluency masterclasses.
          </p>
          <button
            onClick={() => navigateTo('courses')}
            className="px-5 py-2.5 rounded-xl bg-blue-600 text-white font-bold text-xs inline-flex items-center gap-1.5"
          >
            Browse Course Catalog <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      )}
    </div>
  );
};
