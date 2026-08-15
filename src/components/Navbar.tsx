import React, { useState, useRef, useEffect } from 'react';
import { useApp, PageView } from '../context/AppContext';
import {
  GraduationCap,
  Search,
  Moon,
  Sun,
  Menu,
  X,
  User as UserIcon,
  BookOpen,
  Award,
  BarChart3,
  Heart,
  FileText,
  LogOut,
  Shield,
  Layers,
  Sparkles,
  ChevronDown
} from 'lucide-react';

export const Navbar: React.FC = () => {
  const {
    currentUser,
    currentRole,
    currentView,
    navigateTo,
    openAuthModal,
    logout,
    switchRole,
    darkMode,
    toggleDarkMode,
    searchFilters,
    setSearchFilters
  } = useApp();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);
  const [roleDropdownOpen, setRoleDropdownOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  const profileRef = useRef<HTMLDivElement>(null);
  const roleRef = useRef<HTMLDivElement>(null);

  // Close dropdowns on outside click
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (profileRef.current && !profileRef.current.contains(e.target as Node)) {
        setProfileDropdownOpen(false);
      }
      if (roleRef.current && !roleRef.current.contains(e.target as Node)) {
        setRoleDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchFilters.query.trim()) {
      navigateTo('courses');
    }
  };

  const navLinkClass = (viewName: PageView) => {
    const isActive = currentView === viewName;
    return `text-xs font-semibold px-3 py-2 rounded-lg transition-colors duration-200 ${
      isActive
        ? 'text-blue-600 dark:text-blue-400 bg-blue-50/80 dark:bg-blue-950/40'
        : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100/60 dark:hover:bg-slate-800/60'
    }`;
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-white/90 dark:bg-slate-900/90 backdrop-blur-md border-b border-slate-200/80 dark:border-slate-800 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-4">
          {/* Logo */}
          <div
            onClick={() => navigateTo('home')}
            className="flex items-center gap-3 cursor-pointer group shrink-0"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-700 via-indigo-600 to-blue-500 text-white flex items-center justify-center shadow-md shadow-blue-500/20 group-hover:scale-105 transition-transform">
              <GraduationCap className="w-6 h-6" />
            </div>
            <div className="flex flex-col">
              <span className="font-extrabold text-base tracking-tight text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                Fazal e Mula
              </span>
              <span className="text-[10px] tracking-widest uppercase font-bold text-blue-600 dark:text-blue-400 -mt-1">
                Academy
              </span>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1">
            <button onClick={() => navigateTo('home')} className={navLinkClass('home')}>
              Home
            </button>
            <button
              onClick={() => {
                setSearchFilters((prev) => ({ ...prev, category: 'all' }));
                navigateTo('courses');
              }}
              className={navLinkClass('courses')}
            >
              Courses
            </button>
            <button
              onClick={() => {
                setSearchFilters((prev) => ({ ...prev, category: 'programming' }));
                navigateTo('courses');
              }}
              className="text-xs font-semibold px-3 py-2 rounded-lg text-slate-600 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
            >
              Programming
            </button>
            <button
              onClick={() => {
                setSearchFilters((prev) => ({ ...prev, category: 'english' }));
                navigateTo('courses');
              }}
              className="text-xs font-semibold px-3 py-2 rounded-lg text-slate-600 dark:text-slate-300 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors"
            >
              English
            </button>
            <button onClick={() => navigateTo('resources')} className={navLinkClass('resources')}>
              Resources
            </button>
            <button onClick={() => navigateTo('blog')} className={navLinkClass('blog')}>
              Blog
            </button>
            <button onClick={() => navigateTo('pricing')} className={navLinkClass('pricing')}>
              Pricing
            </button>
            <button onClick={() => navigateTo('about')} className={navLinkClass('about')}>
              About
            </button>
          </nav>

          {/* Search Bar & Actions */}
          <div className="flex items-center gap-2.5">
            {/* Global Search Input */}
            <form onSubmit={handleSearchSubmit} className="hidden md:flex relative items-center">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 pointer-events-none" />
              <input
                type="text"
                value={searchFilters.query}
                onChange={(e) => setSearchFilters((prev) => ({ ...prev, query: e.target.value }))}
                placeholder="Search courses, notes, topics..."
                className="w-48 lg:w-60 pl-9 pr-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/80 text-slate-900 dark:text-white placeholder-slate-400 text-xs focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all focus:w-64"
              />
            </form>

            {/* Mobile Search Toggle */}
            <button
              onClick={() => setSearchOpen(!searchOpen)}
              className="md:hidden p-2 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition"
            >
              <Search className="w-4 h-4" />
            </button>

            {/* Dark Mode Toggle */}
            <button
              type="button"
              onClick={toggleDarkMode}
              className="p-2 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition"
              title="Toggle Theme"
            >
              {darkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-slate-600" />}
            </button>

            {/* Role Switcher Demo Dropdown */}
            <div className="relative hidden sm:block" ref={roleRef}>
              <button
                type="button"
                onClick={() => setRoleDropdownOpen(!roleDropdownOpen)}
                className="px-2.5 py-1.5 rounded-xl text-xs font-semibold bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 flex items-center gap-1.5 transition border border-slate-200/80 dark:border-slate-700"
              >
                <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                <span className="capitalize">{currentRole}</span>
                <ChevronDown className="w-3 h-3 text-slate-400" />
              </button>

              {roleDropdownOpen && (
                <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-slate-900 rounded-xl shadow-xl border border-slate-200 dark:border-slate-800 py-1 z-50 text-xs">
                  <div className="px-3 py-1.5 text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                    Switch Active Role
                  </div>
                  <button
                    onClick={() => {
                      switchRole('student');
                      setRoleDropdownOpen(false);
                    }}
                    className={`w-full px-3 py-2 text-left flex items-center gap-2 hover:bg-slate-50 dark:hover:bg-slate-800 ${
                      currentRole === 'student' ? 'text-blue-600 font-bold bg-blue-50/50 dark:bg-blue-950/30' : 'text-slate-700 dark:text-slate-300'
                    }`}
                  >
                    <GraduationCap className="w-3.5 h-3.5 text-blue-500" /> Student Profile
                  </button>
                  <button
                    onClick={() => {
                      switchRole('instructor');
                      setRoleDropdownOpen(false);
                    }}
                    className={`w-full px-3 py-2 text-left flex items-center gap-2 hover:bg-slate-50 dark:hover:bg-slate-800 ${
                      currentRole === 'instructor' ? 'text-indigo-600 font-bold bg-indigo-50/50 dark:bg-indigo-950/30' : 'text-slate-700 dark:text-slate-300'
                    }`}
                  >
                    <UserIcon className="w-3.5 h-3.5 text-indigo-500" /> Instructor Profile
                  </button>
                  <button
                    onClick={() => {
                      switchRole('admin');
                      setRoleDropdownOpen(false);
                    }}
                    className={`w-full px-3 py-2 text-left flex items-center gap-2 hover:bg-slate-50 dark:hover:bg-slate-800 ${
                      currentRole === 'admin' ? 'text-purple-600 font-bold bg-purple-50/50 dark:bg-purple-950/30' : 'text-slate-700 dark:text-slate-300'
                    }`}
                  >
                    <Shield className="w-3.5 h-3.5 text-purple-500" /> Admin Profile
                  </button>
                </div>
              )}
            </div>

            {/* Authentication Buttons or User Dropdown */}
            {currentUser ? (
              <div className="relative" ref={profileRef}>
                <button
                  type="button"
                  onClick={() => setProfileDropdownOpen(!profileDropdownOpen)}
                  className="flex items-center gap-2 p-1 pl-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 transition border border-slate-200/80 dark:border-slate-700"
                >
                  <span className="text-xs font-bold text-slate-800 dark:text-slate-200 hidden sm:inline max-w-[100px] truncate">
                    {currentUser.name}
                  </span>
                  <img
                    src={currentUser.avatar}
                    alt={currentUser.name}
                    referrerPolicy="no-referrer"
                    className="w-7 h-7 rounded-lg object-cover border border-blue-500"
                  />
                </button>

                {profileDropdownOpen && (
                  <div className="absolute right-0 mt-2 w-56 bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 py-2 z-50 text-xs">
                    <div className="px-4 py-2.5 border-b border-slate-100 dark:border-slate-800">
                      <div className="font-bold text-slate-900 dark:text-white truncate">{currentUser.name}</div>
                      <div className="text-[11px] text-slate-400 truncate">{currentUser.email}</div>
                      <span className="inline-block mt-1 px-2 py-0.5 text-[10px] font-bold rounded-md bg-blue-100 text-blue-800 dark:bg-blue-900/60 dark:text-blue-300 uppercase">
                        {currentUser.role}
                      </span>
                    </div>

                    <div className="py-1">
                      <button
                        onClick={() => {
                          navigateTo('student-dashboard');
                          setProfileDropdownOpen(false);
                        }}
                        className="w-full px-4 py-2 text-left flex items-center gap-2.5 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 hover:text-blue-600 transition"
                      >
                        <Layers className="w-4 h-4 text-blue-500" /> Student Dashboard
                      </button>
                      <button
                        onClick={() => {
                          navigateTo('my-courses');
                          setProfileDropdownOpen(false);
                        }}
                        className="w-full px-4 py-2 text-left flex items-center gap-2.5 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 hover:text-blue-600 transition"
                      >
                        <BookOpen className="w-4 h-4 text-indigo-500" /> My Courses
                      </button>
                      <button
                        onClick={() => {
                          navigateTo('progress');
                          setProfileDropdownOpen(false);
                        }}
                        className="w-full px-4 py-2 text-left flex items-center gap-2.5 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 hover:text-blue-600 transition"
                      >
                        <BarChart3 className="w-4 h-4 text-emerald-500" /> Learning Progress
                      </button>
                      <button
                        onClick={() => {
                          navigateTo('certificates');
                          setProfileDropdownOpen(false);
                        }}
                        className="w-full px-4 py-2 text-left flex items-center gap-2.5 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 hover:text-blue-600 transition"
                      >
                        <Award className="w-4 h-4 text-amber-500" /> Certificates Earned
                      </button>
                      <button
                        onClick={() => {
                          navigateTo('notes');
                          setProfileDropdownOpen(false);
                        }}
                        className="w-full px-4 py-2 text-left flex items-center gap-2.5 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 hover:text-blue-600 transition"
                      >
                        <FileText className="w-4 h-4 text-cyan-500" /> My Notes & Notebook
                      </button>
                      <button
                        onClick={() => {
                          navigateTo('wishlist');
                          setProfileDropdownOpen(false);
                        }}
                        className="w-full px-4 py-2 text-left flex items-center gap-2.5 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 hover:text-blue-600 transition"
                      >
                        <Heart className="w-4 h-4 text-rose-500" /> Wishlist
                      </button>
                      <button
                        onClick={() => {
                          navigateTo('profile');
                          setProfileDropdownOpen(false);
                        }}
                        className="w-full px-4 py-2 text-left flex items-center gap-2.5 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 hover:text-blue-600 transition"
                      >
                        <UserIcon className="w-4 h-4 text-slate-500" /> Profile Settings
                      </button>

                      {(currentUser.role === 'admin' || currentUser.role === 'instructor') && (
                        <button
                          onClick={() => {
                            navigateTo('admin-dashboard');
                            setProfileDropdownOpen(false);
                          }}
                          className="w-full px-4 py-2 text-left flex items-center gap-2.5 text-purple-600 dark:text-purple-400 font-bold hover:bg-purple-50 dark:hover:bg-purple-950/30 transition border-t border-slate-100 dark:border-slate-800"
                        >
                          <Shield className="w-4 h-4 text-purple-600 dark:text-purple-400" /> Admin & Instructor Panel
                        </button>
                      )}
                    </div>

                    <div className="pt-1 border-t border-slate-100 dark:border-slate-800">
                      <button
                        onClick={() => {
                          logout();
                          setProfileDropdownOpen(false);
                        }}
                        className="w-full px-4 py-2 text-left flex items-center gap-2.5 text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/30 transition font-semibold"
                      >
                        <LogOut className="w-4 h-4" /> Sign Out
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => openAuthModal('login')}
                  className="px-3 py-1.5 rounded-xl text-xs font-bold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition"
                >
                  Log In
                </button>
                <button
                  type="button"
                  onClick={() => openAuthModal('register')}
                  className="px-3.5 py-1.5 rounded-xl text-xs font-bold bg-blue-600 hover:bg-blue-700 text-white shadow-sm shadow-blue-600/20 transition"
                >
                  Get Started
                </button>
              </div>
            )}

            {/* Mobile Hamburger Toggle */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Search Bar Expansion */}
        {searchOpen && (
          <div className="md:hidden pb-3 pt-1">
            <form onSubmit={handleSearchSubmit} className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchFilters.query}
                onChange={(e) => setSearchFilters((prev) => ({ ...prev, query: e.target.value }))}
                placeholder="Search courses, notes, topics..."
                className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white placeholder-slate-400 text-xs focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
              />
            </form>
          </div>
        )}

        {/* Mobile Menu Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden py-4 border-t border-slate-100 dark:border-slate-800 space-y-2">
            <div className="grid grid-cols-2 gap-2 text-xs font-medium pb-3 border-b border-slate-100 dark:border-slate-800">
              <button
                onClick={() => {
                  navigateTo('home');
                  setMobileMenuOpen(false);
                }}
                className="p-2.5 text-left rounded-xl bg-slate-50 dark:bg-slate-800/60 text-slate-800 dark:text-slate-200"
              >
                🏠 Home
              </button>
              <button
                onClick={() => {
                  setSearchFilters((prev) => ({ ...prev, category: 'all' }));
                  navigateTo('courses');
                  setMobileMenuOpen(false);
                }}
                className="p-2.5 text-left rounded-xl bg-slate-50 dark:bg-slate-800/60 text-slate-800 dark:text-slate-200"
              >
                📚 All Courses
              </button>
              <button
                onClick={() => {
                  setSearchFilters((prev) => ({ ...prev, category: 'programming' }));
                  navigateTo('courses');
                  setMobileMenuOpen(false);
                }}
                className="p-2.5 text-left rounded-xl bg-indigo-50 dark:bg-indigo-950/40 text-indigo-700 dark:text-indigo-300 font-semibold"
              >
                💻 Programming
              </button>
              <button
                onClick={() => {
                  setSearchFilters((prev) => ({ ...prev, category: 'english' }));
                  navigateTo('courses');
                  setMobileMenuOpen(false);
                }}
                className="p-2.5 text-left rounded-xl bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 font-semibold"
              >
                🗣️ English Tracks
              </button>
              <button
                onClick={() => {
                  navigateTo('resources');
                  setMobileMenuOpen(false);
                }}
                className="p-2.5 text-left rounded-xl bg-slate-50 dark:bg-slate-800/60 text-slate-800 dark:text-slate-200"
              >
                📥 Resources
              </button>
              <button
                onClick={() => {
                  navigateTo('blog');
                  setMobileMenuOpen(false);
                }}
                className="p-2.5 text-left rounded-xl bg-slate-50 dark:bg-slate-800/60 text-slate-800 dark:text-slate-200"
              >
                📰 Blog & Guides
              </button>
              <button
                onClick={() => {
                  navigateTo('verify-certificate');
                  setMobileMenuOpen(false);
                }}
                className="p-2.5 text-left rounded-xl bg-amber-50 dark:bg-amber-950/40 text-amber-700 dark:text-amber-300 font-semibold"
              >
                🛡️ Verify Certificate
              </button>
              <button
                onClick={() => {
                  navigateTo('about');
                  setMobileMenuOpen(false);
                }}
                className="p-2.5 text-left rounded-xl bg-slate-50 dark:bg-slate-800/60 text-slate-800 dark:text-slate-200"
              >
                ℹ️ About Academy
              </button>
            </div>

            {currentUser && (
              <div className="pt-2">
                <div className="text-[11px] font-bold uppercase text-slate-400 tracking-wider mb-2">
                  My LMS Portal
                </div>
                <div className="grid grid-cols-2 gap-2 text-xs">
                  <button
                    onClick={() => {
                      navigateTo('student-dashboard');
                      setMobileMenuOpen(false);
                    }}
                    className="p-2 rounded-xl bg-blue-50 dark:bg-blue-950/40 text-blue-700 dark:text-blue-300 text-left font-semibold"
                  >
                    Dashboard
                  </button>
                  <button
                    onClick={() => {
                      navigateTo('my-courses');
                      setMobileMenuOpen(false);
                    }}
                    className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 text-left"
                  >
                    My Courses
                  </button>
                  <button
                    onClick={() => {
                      navigateTo('certificates');
                      setMobileMenuOpen(false);
                    }}
                    className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 text-left"
                  >
                    Certificates
                  </button>
                  <button
                    onClick={() => {
                      navigateTo('notes');
                      setMobileMenuOpen(false);
                    }}
                    className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 text-left"
                  >
                    My Notes
                  </button>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </header>
  );
};
