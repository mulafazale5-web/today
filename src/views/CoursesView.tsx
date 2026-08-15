import React, { useState, useMemo } from 'react';
import { useApp } from '../context/AppContext';
import { CourseCard } from '../components/CourseCard';
import { Search, Filter, LayoutGrid, List, SlidersHorizontal, BookOpen, Star, RefreshCw } from 'lucide-react';
import { DifficultyLevel } from '../types';

export const CoursesView: React.FC = () => {
  const { courses, searchFilters, setSearchFilters } = useApp();
  const [layout, setLayout] = useState<'grid' | 'list'>('grid');
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  // Filter and sort courses
  const filteredCourses = useMemo(() => {
    return courses.filter((course) => {
      // Query filter
      if (searchFilters.query.trim()) {
        const q = searchFilters.query.toLowerCase();
        const matchesTitle = course.title.toLowerCase().includes(q);
        const matchesDesc = course.description.toLowerCase().includes(q);
        const matchesSub = course.subCategory.toLowerCase().includes(q);
        const matchesInstructor = course.instructor.name.toLowerCase().includes(q);
        if (!matchesTitle && !matchesDesc && !matchesSub && !matchesInstructor) {
          return false;
        }
      }

      // Category filter
      if (searchFilters.category !== 'all' && course.category !== searchFilters.category) {
        return false;
      }

      // Difficulty filter
      if (searchFilters.difficulty !== 'all' && course.difficulty !== searchFilters.difficulty) {
        return false;
      }

      // Price filter
      if (searchFilters.priceType === 'free' && course.isPremium) return false;
      if (searchFilters.priceType === 'premium' && !course.isPremium) return false;

      // Rating filter
      if (searchFilters.rating > 0 && course.rating < searchFilters.rating) return false;

      return true;
    }).sort((a, b) => {
      if (searchFilters.sortBy === 'rating') return b.rating - a.rating;
      if (searchFilters.sortBy === 'duration') return b.durationHours - a.durationHours;
      if (searchFilters.sortBy === 'newest') return new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime();
      return b.studentCount - a.studentCount; // default 'popular'
    });
  }, [courses, searchFilters]);

  const resetFilters = () => {
    setSearchFilters({
      query: '',
      category: 'all',
      difficulty: 'all',
      duration: 'all',
      rating: 0,
      priceType: 'all',
      sortBy: 'popular'
    });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Header Banner */}
      <div className="p-8 rounded-3xl bg-gradient-to-r from-blue-700 via-indigo-700 to-slate-900 text-white shadow-lg flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md text-xs font-semibold text-blue-100">
            <BookOpen className="w-3.5 h-3.5" />
            <span>Curated Academic Catalog</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-black tracking-tight">
            Explore Courses & Programs
          </h1>
          <p className="text-sm text-blue-100 max-w-xl">
            Choose from comprehensive tracks in Programming and English fluency. Learn with connected YouTube video lessons, code notes, quizzes, and earn certificates.
          </p>
        </div>

        {/* Global Search inside Banner */}
        <div className="relative w-full md:w-80">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchFilters.query}
            onChange={(e) => setSearchFilters((prev) => ({ ...prev, query: e.target.value }))}
            placeholder="Search any skill, lesson or topic..."
            className="w-full pl-10 pr-4 py-3 rounded-2xl bg-white text-slate-900 placeholder-slate-400 text-xs font-medium focus:outline-none focus:ring-4 focus:ring-blue-400/30 shadow-md"
          />
        </div>
      </div>

      {/* Main Filter & Results Section */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Sidebar Filters (Desktop) */}
        <div className="hidden lg:block space-y-6">
          <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-xs space-y-6">
            <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-slate-800">
              <span className="font-bold text-sm text-slate-900 dark:text-white flex items-center gap-2">
                <SlidersHorizontal className="w-4 h-4 text-blue-600" />
                Filter Courses
              </span>
              <button
                onClick={resetFilters}
                className="text-xs text-slate-500 hover:text-blue-600 dark:hover:text-blue-400 flex items-center gap-1"
              >
                <RefreshCw className="w-3 h-3" /> Reset
              </button>
            </div>

            {/* Category Filter */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider">
                Category
              </label>
              <div className="space-y-1.5">
                {[
                  { id: 'all', label: 'All Courses' },
                  { id: 'programming', label: '💻 Programming' },
                  { id: 'english', label: '🗣️ English Masterclasses' }
                ].map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => setSearchFilters((prev) => ({ ...prev, category: cat.id as any }))}
                    className={`w-full text-left px-3 py-2 rounded-xl text-xs font-medium transition flex items-center justify-between ${
                      searchFilters.category === cat.id
                        ? 'bg-blue-50 dark:bg-blue-950/50 text-blue-600 dark:text-blue-400 font-bold'
                        : 'text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
                    }`}
                  >
                    <span>{cat.label}</span>
                    {searchFilters.category === cat.id && <span className="w-1.5 h-1.5 rounded-full bg-blue-600" />}
                  </button>
                ))}
              </div>
            </div>

            {/* Difficulty Filter */}
            <div className="space-y-2 pt-4 border-t border-slate-100 dark:border-slate-800">
              <label className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider">
                Difficulty Level
              </label>
              <div className="space-y-1.5">
                {['all', 'Beginner', 'Intermediate', 'Advanced', 'All Levels'].map((lvl) => (
                  <button
                    key={lvl}
                    onClick={() => setSearchFilters((prev) => ({ ...prev, difficulty: lvl as any }))}
                    className={`w-full text-left px-3 py-2 rounded-xl text-xs font-medium transition flex items-center justify-between ${
                      searchFilters.difficulty === lvl
                        ? 'bg-blue-50 dark:bg-blue-950/50 text-blue-600 dark:text-blue-400 font-bold'
                        : 'text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
                    }`}
                  >
                    <span>{lvl === 'all' ? 'Any Difficulty' : lvl}</span>
                    {searchFilters.difficulty === lvl && <span className="w-1.5 h-1.5 rounded-full bg-blue-600" />}
                  </button>
                ))}
              </div>
            </div>

            {/* Price Type */}
            <div className="space-y-2 pt-4 border-t border-slate-100 dark:border-slate-800">
              <label className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider">
                Tuition Type
              </label>
              <div className="grid grid-cols-3 gap-1">
                {[
                  { id: 'all', label: 'All' },
                  { id: 'free', label: 'Free' },
                  { id: 'premium', label: 'Premium' }
                ].map((p) => (
                  <button
                    key={p.id}
                    onClick={() => setSearchFilters((prev) => ({ ...prev, priceType: p.id as any }))}
                    className={`py-1.5 text-center text-xs font-semibold rounded-lg border transition ${
                      searchFilters.priceType === p.id
                        ? 'border-blue-600 bg-blue-50 dark:bg-blue-950/40 text-blue-600 dark:text-blue-400'
                        : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    {p.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Rating Filter */}
            <div className="space-y-2 pt-4 border-t border-slate-100 dark:border-slate-800">
              <label className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider">
                Minimum Rating
              </label>
              <div className="flex items-center gap-1 text-xs">
                {[0, 4.5, 4.8, 4.9].map((rate) => (
                  <button
                    key={rate}
                    onClick={() => setSearchFilters((prev) => ({ ...prev, rating: rate }))}
                    className={`flex-1 py-1.5 px-1 rounded-lg border text-center font-bold flex items-center justify-center gap-1 transition ${
                      searchFilters.rating === rate
                        ? 'border-amber-500 bg-amber-50 dark:bg-amber-950/40 text-amber-700 dark:text-amber-300'
                        : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    {rate === 0 ? 'All' : <><Star className="w-3 h-3 fill-amber-400 text-amber-400" />{rate}+</>}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Course Catalog Content */}
        <div className="lg:col-span-3 space-y-6">
          {/* Top Controls Bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-xs">
            <div className="flex items-center gap-2">
              <button
                onClick={() => setMobileFilterOpen(!mobileFilterOpen)}
                className="lg:hidden px-3 py-2 rounded-xl text-xs font-bold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 flex items-center gap-1.5"
              >
                <Filter className="w-3.5 h-3.5" />
                Filters
              </button>
              <span className="text-xs text-slate-500 dark:text-slate-400">
                Showing <strong className="text-slate-900 dark:text-white font-bold">{filteredCourses.length}</strong> available courses
              </span>
            </div>

            <div className="flex items-center gap-3">
              {/* Sort Dropdown */}
              <div className="flex items-center gap-1 text-xs">
                <span className="text-slate-400 hidden sm:inline">Sort:</span>
                <select
                  value={searchFilters.sortBy}
                  onChange={(e) => setSearchFilters((prev) => ({ ...prev, sortBy: e.target.value as any }))}
                  className="px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-slate-200 text-xs font-semibold focus:outline-none"
                >
                  <option value="popular">Most Popular</option>
                  <option value="rating">Highest Rated</option>
                  <option value="newest">Recently Updated</option>
                  <option value="duration">Course Duration</option>
                </select>
              </div>

              {/* Grid / List view toggle */}
              <div className="flex items-center bg-slate-100 dark:bg-slate-800 p-1 rounded-xl border border-slate-200 dark:border-slate-700">
                <button
                  onClick={() => setLayout('grid')}
                  className={`p-1.5 rounded-lg transition ${
                    layout === 'grid'
                      ? 'bg-white dark:bg-slate-700 text-blue-600 shadow-xs'
                      : 'text-slate-400 hover:text-slate-600 dark:hover:text-slate-200'
                  }`}
                  title="Grid View"
                >
                  <LayoutGrid className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setLayout('list')}
                  className={`p-1.5 rounded-lg transition ${
                    layout === 'list'
                      ? 'bg-white dark:bg-slate-700 text-blue-600 shadow-xs'
                      : 'text-slate-400 hover:text-slate-600 dark:hover:text-slate-200'
                  }`}
                  title="List View"
                >
                  <List className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Mobile Filter Drawer */}
          {mobileFilterOpen && (
            <div className="lg:hidden p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-4">
              <div className="flex items-center justify-between">
                <span className="font-bold text-xs">Filter Categories</span>
                <button onClick={resetFilters} className="text-xs text-blue-600">Reset</button>
              </div>
              <div className="flex flex-wrap gap-2 text-xs">
                {['all', 'programming', 'english'].map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setSearchFilters((prev) => ({ ...prev, category: cat as any }))}
                    className={`px-3 py-1.5 rounded-lg border capitalize ${
                      searchFilters.category === cat
                        ? 'bg-blue-600 text-white border-blue-600 font-bold'
                        : 'border-slate-200 text-slate-600'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Courses Grid/List */}
          {filteredCourses.length > 0 ? (
            <div
              className={
                layout === 'grid'
                  ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'
                  : 'space-y-4'
              }
            >
              {filteredCourses.map((course) => (
                <CourseCard key={course.id} course={course} layout={layout} />
              ))}
            </div>
          ) : (
            <div className="p-12 text-center rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 space-y-4">
              <div className="w-16 h-16 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center mx-auto text-slate-400">
                <Search className="w-8 h-8" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                No courses match your active search filters
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 max-w-sm mx-auto">
                Try clearing your search query or selecting a different category or difficulty level.
              </p>
              <button
                onClick={resetFilters}
                className="px-4 py-2 rounded-xl bg-blue-600 text-white font-bold text-xs"
              >
                Reset All Filters
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
