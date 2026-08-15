import React from 'react';
import { useApp } from '../context/AppContext';
import { CourseCard } from '../components/CourseCard';
import {
  Code,
  Languages,
  Award,
  BookOpen,
  CheckCircle,
  Users,
  Video,
  Sparkles,
  ArrowRight,
  TrendingUp,
  FileCode2,
  Clock,
  Star,
  Quote
} from 'lucide-react';
import { motion } from 'motion/react';

export const HomeView: React.FC = () => {
  const { courses, blogPosts, navigateTo, setSearchFilters, openAuthModal, currentUser } = useApp();

  const featuredCourses = courses.filter((c) => c.isFeatured);
  const programmingCourses = courses.filter((c) => c.category === 'programming').slice(0, 4);
  const englishCourses = courses.filter((c) => c.category === 'english').slice(0, 4);

  const stats = [
    { label: 'Active Students', value: '45,000+', icon: Users, color: 'text-blue-600 dark:text-blue-400' },
    { label: 'Video Lessons & Notes', value: '250+', icon: Video, color: 'text-indigo-600 dark:text-indigo-400' },
    { label: 'Quizzes & Exercises', value: '1,200+', icon: CheckCircle, color: 'text-emerald-600 dark:text-emerald-400' },
    { label: 'Certificates Awarded', value: '18,500+', icon: Award, color: 'text-amber-600 dark:text-amber-400' }
  ];

  const valueProps = [
    {
      icon: Video,
      title: 'YouTube Classroom Player',
      desc: 'Seamlessly watch high-definition video lectures directly inside the platform with timestamps and previous/next navigation.',
      color: 'bg-rose-50 text-rose-600 dark:bg-rose-950/40 dark:text-rose-400'
    },
    {
      icon: FileCode2,
      title: 'Interactive Code & Notes',
      desc: 'Every lesson includes syntax-highlighted code blocks, key concept breakdowns, and a personal "My Notes" cloud notebook.',
      color: 'bg-blue-50 text-blue-600 dark:bg-blue-950/40 dark:text-blue-400'
    },
    {
      icon: CheckCircle,
      title: 'Graded Quizzes & Tests',
      desc: 'Reinforce learning with instant multiple-choice, true/false, short-answer questions and comprehensive answer explanations.',
      color: 'bg-emerald-50 text-emerald-600 dark:bg-emerald-950/40 dark:text-emerald-400'
    },
    {
      icon: Award,
      title: 'Verified Digital Certificates',
      desc: 'Earn an authentic certificate with a unique verification code that employers can check live on our public verification registry.',
      color: 'bg-amber-50 text-amber-600 dark:bg-amber-950/40 dark:text-amber-400'
    }
  ];

  const studentReviews = [
    {
      name: 'Zubair Khan',
      role: 'Full-Stack Developer Intern',
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=120&auto=format&fit=crop&q=80',
      comment: 'Fazal e Mula Academy provided the most structured programming curriculum I have ever seen. The combination of video lessons, code notes, and checkpoint quizzes helped me land my first tech internship.',
      rating: 5,
      course: 'Modern JavaScript from Scratch'
    },
    {
      name: 'Fatima Noor',
      role: 'Business Analyst',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=120&auto=format&fit=crop&q=80',
      comment: 'Prof. Sarah\'s Spoken English course gave me the confidence to lead client meetings and speak fluently without translation hesitation. Verifying my certificate was instant!',
      rating: 5,
      course: 'Spoken English & Fluency'
    },
    {
      name: 'Omar Farooq',
      role: 'Frontend Engineer',
      avatar: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?w=120&auto=format&fit=crop&q=80',
      comment: 'The React and Full-Stack tracks are deeply practical. The code notes with downloadable cheat sheets are now my everyday desk reference.',
      rating: 5,
      course: 'React.js & Modern Frontend'
    }
  ];

  return (
    <div className="space-y-20 pb-20">
      {/* 1. Hero Section */}
      <section className="relative pt-12 pb-16 lg:pt-20 lg:pb-24 overflow-hidden border-b border-slate-200/70 dark:border-slate-800/70 bg-gradient-to-b from-blue-50/50 via-white to-transparent dark:from-slate-900/60 dark:via-slate-900 dark:to-slate-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Content */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="lg:col-span-7 space-y-6 text-center lg:text-left"
            >
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-100/80 dark:bg-blue-900/40 text-blue-700 dark:text-blue-300 text-xs font-bold border border-blue-200 dark:border-blue-800">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Premier Online Learning & Courses Platform</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-slate-900 dark:text-white tracking-tight leading-[1.1]">
                Learn Skills. <br className="hidden sm:inline" />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 dark:from-blue-400 dark:via-indigo-400 dark:to-purple-400">
                  Build Your Future.
                </span>
              </h1>

              <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
                Master programming, English, and practical digital skills through structured courses, video lessons, notes, quizzes, and certificates.
              </p>

              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => navigateTo('courses')}
                  className="px-6 py-3.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm shadow-lg shadow-blue-600/25 transition-all transform hover:-translate-y-0.5 flex items-center gap-2"
                >
                  Explore Courses
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    if (currentUser) {
                      navigateTo('student-dashboard');
                    } else {
                      openAuthModal('register');
                    }
                  }}
                  className="px-6 py-3.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700/80 text-slate-800 dark:text-slate-200 font-bold text-sm shadow-xs transition-all"
                >
                  {currentUser ? 'My Dashboard' : 'Start Learning Free'}
                </button>
              </div>

              {/* Badges / Micro-Social Proof */}
              <div className="pt-4 flex flex-wrap items-center justify-center lg:justify-start gap-6 text-xs text-slate-500 dark:text-slate-400">
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-emerald-500" />
                  <span>100% Free & Open Tracks</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-emerald-500" />
                  <span>Verified PDF Certificates</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-emerald-500" />
                  <span>Interactive Code Notes</span>
                </div>
              </div>
            </motion.div>

            {/* Right Hero Visual Showcase Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="lg:col-span-5"
            >
              <div className="relative mx-auto max-w-md bg-white dark:bg-slate-900 rounded-3xl p-5 border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/10 rounded-full blur-3xl" />
                <div className="relative rounded-2xl overflow-hidden mb-4 border border-slate-100 dark:border-slate-800">
                  <img
                    src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800&auto=format&fit=crop&q=80"
                    alt="Online classroom interface"
                    referrerPolicy="no-referrer"
                    className="w-full h-48 object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent flex items-end p-4">
                    <div className="text-white">
                      <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-blue-600 uppercase">Live LMS Demo</span>
                      <h4 className="font-bold text-sm mt-1">Interactive Lesson Classroom</h4>
                    </div>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-slate-700 dark:text-slate-300">Modern JavaScript (ES6+)</span>
                    <span className="text-blue-600 dark:text-blue-400 font-bold">Progress: 72%</span>
                  </div>

                  <div className="w-full bg-slate-100 dark:bg-slate-800 rounded-full h-2 overflow-hidden">
                    <div className="bg-gradient-to-r from-blue-600 to-indigo-600 h-2 rounded-full w-[72%]" />
                  </div>

                  <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/70 border border-slate-100 dark:border-slate-800 flex items-center justify-between">
                    <div className="flex items-center gap-2 text-xs">
                      <Award className="w-4 h-4 text-amber-500" />
                      <span className="text-slate-600 dark:text-slate-300 font-medium">Certificate Status</span>
                    </div>
                    <span className="text-[11px] font-bold text-emerald-600 bg-emerald-50 dark:bg-emerald-950/40 px-2 py-0.5 rounded-md">
                      Unlocked on Pass
                    </span>
                  </div>

                  <button
                    onClick={() => navigateTo('courses')}
                    className="w-full py-2.5 rounded-xl bg-slate-900 hover:bg-blue-600 dark:bg-blue-600 dark:hover:bg-blue-700 text-white text-xs font-bold transition flex items-center justify-center gap-1.5"
                  >
                    Start Free Demo Course
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. Platform Statistics Bar */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
          {stats.map((stat, i) => {
            const Icon = stat.icon;
            return (
              <div
                key={i}
                className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-xs flex flex-col items-center text-center group hover:border-blue-500/40 transition"
              >
                <div className={`p-3 rounded-xl bg-slate-50 dark:bg-slate-800 mb-3 group-hover:scale-110 transition-transform ${stat.color}`}>
                  <Icon className="w-6 h-6" />
                </div>
                <div className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight">
                  {stat.value}
                </div>
                <div className="text-xs font-medium text-slate-500 dark:text-slate-400 mt-1">
                  {stat.label}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 3. Featured & Popular Courses */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400 mb-1">
              <TrendingUp className="w-3.5 h-3.5" />
              <span>Trending Curriculum</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight">
              Featured & Popular Courses
            </h2>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
              Hand-picked comprehensive learning tracks curated by senior industry educators.
            </p>
          </div>
          <button
            onClick={() => navigateTo('courses')}
            className="text-xs font-bold text-blue-600 dark:text-blue-400 hover:text-blue-700 flex items-center gap-1 shrink-0"
          >
            View all {courses.length} courses
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredCourses.slice(0, 3).map((course) => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>
      </section>

      {/* 4. Programming Courses Showcase */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-indigo-900 via-slate-900 to-slate-950 text-white border border-indigo-800/40 shadow-xl overflow-hidden relative">
          <div className="absolute top-0 right-0 w-80 h-80 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />
          <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
            <div className="space-y-1">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-indigo-500/20 text-indigo-300 text-xs font-bold border border-indigo-500/30">
                <Code className="w-3.5 h-3.5" />
                Software Engineering Track
              </div>
              <h2 className="text-2xl sm:text-3xl font-black tracking-tight">
                Programming Courses
              </h2>
              <p className="text-xs sm:text-sm text-indigo-200/80 max-w-xl">
                Master HTML & CSS, JavaScript, React, Python, Database SQL, Node.js, and Full-Stack engineering with real syntax-highlighted code notes and verified YouTube video lectures.
              </p>
            </div>
            <button
              onClick={() => {
                setSearchFilters((prev) => ({ ...prev, category: 'programming' }));
                navigateTo('courses');
              }}
              className="px-4 py-2.5 rounded-xl bg-white hover:bg-indigo-50 text-indigo-950 text-xs font-bold transition shadow-sm flex items-center gap-1.5 shrink-0"
            >
              Browse All Programming
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 relative z-10">
            {programmingCourses.map((course) => (
              <CourseCard key={course.id} course={course} />
            ))}
          </div>
        </div>
      </section>

      {/* 5. English Courses Showcase */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-emerald-950 via-slate-900 to-slate-950 text-white border border-emerald-800/40 shadow-xl overflow-hidden relative">
          <div className="absolute top-0 right-0 w-80 h-80 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
          <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
            <div className="space-y-1">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-emerald-500/20 text-emerald-300 text-xs font-bold border border-emerald-500/30">
                <Languages className="w-3.5 h-3.5" />
                Language Mastery Track
              </div>
              <h2 className="text-2xl sm:text-3xl font-black tracking-tight">
                English Communication & Fluency
              </h2>
              <p className="text-xs sm:text-sm text-emerald-200/80 max-w-xl">
                Spoken English, grammar mastery, vocabulary expansion, pronunciation drills, and workplace writing masterclasses for global career success.
              </p>
            </div>
            <button
              onClick={() => {
                setSearchFilters((prev) => ({ ...prev, category: 'english' }));
                navigateTo('courses');
              }}
              className="px-4 py-2.5 rounded-xl bg-white hover:bg-emerald-50 text-emerald-950 text-xs font-bold transition shadow-sm flex items-center gap-1.5 shrink-0"
            >
              Browse All English Tracks
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 relative z-10">
            {englishCourses.map((course) => (
              <CourseCard key={course.id} course={course} />
            ))}
          </div>
        </div>
      </section>

      {/* 6. Why Learn With Us? (Value Props) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="text-xs font-bold text-blue-600 dark:text-blue-400 uppercase tracking-widest">
            The LMS Difference
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight">
            Why Learn With Fazal e Mula Academy?
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Built as a real educational learning management platform with structured milestones, note-taking tools, and verified proof of competence.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {valueProps.map((prop, idx) => {
            const Icon = prop.icon;
            return (
              <div
                key={idx}
                className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-xs hover:shadow-lg transition space-y-3"
              >
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${prop.color}`}>
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-base font-bold text-slate-900 dark:text-white">
                  {prop.title}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                  {prop.desc}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* 7. Student Reviews / Testimonials */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="text-xs font-bold text-amber-500 uppercase tracking-widest">
            Student Success Stories
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight">
            Loved by 45,000+ Students Worldwide
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {studentReviews.map((rev, idx) => (
            <div
              key={idx}
              className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-xs flex flex-col justify-between"
            >
              <div className="space-y-3">
                <div className="flex items-center gap-1 text-amber-400">
                  {[...Array(rev.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400" />
                  ))}
                </div>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed italic">
                  "{rev.comment}"
                </p>
              </div>

              <div className="pt-4 mt-4 border-t border-slate-100 dark:border-slate-800 flex items-center gap-3">
                <img
                  src={rev.avatar}
                  alt={rev.name}
                  referrerPolicy="no-referrer"
                  className="w-10 h-10 rounded-full object-cover border border-slate-200 dark:border-slate-700"
                />
                <div>
                  <div className="text-xs font-bold text-slate-900 dark:text-white">{rev.name}</div>
                  <div className="text-[11px] text-slate-400">{rev.role}</div>
                  <div className="text-[10px] text-blue-600 dark:text-blue-400 font-semibold">{rev.course}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 8. Latest Articles / Blog */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-black text-slate-900 dark:text-white tracking-tight">
              Latest Learning Guides & Articles
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Expert advice on programming paradigms, English fluency techniques, and career growth.
            </p>
          </div>
          <button
            onClick={() => navigateTo('blog')}
            className="text-xs font-bold text-blue-600 dark:text-blue-400 hover:underline flex items-center gap-1"
          >
            All Articles <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {blogPosts.slice(0, 4).map((post) => (
            <div
              key={post.id}
              onClick={() => navigateTo('blog-post', { blogId: post.id })}
              className="group bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 overflow-hidden shadow-xs hover:shadow-lg transition cursor-pointer flex flex-col justify-between"
            >
              <div>
                <div className="h-40 overflow-hidden relative">
                  <img
                    src={post.coverImage}
                    alt={post.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <span className="absolute top-2.5 left-2.5 px-2 py-0.5 text-[10px] font-bold rounded bg-slate-900/80 backdrop-blur-md text-white">
                    {post.category}
                  </span>
                </div>
                <div className="p-4 space-y-2">
                  <div className="flex items-center gap-2 text-[11px] text-slate-400">
                    <Clock className="w-3 h-3" />
                    <span>{post.readTimeMinutes} min read</span>
                    <span>&bull;</span>
                    <span>{post.publishedAt}</span>
                  </div>
                  <h3 className="font-bold text-xs sm:text-sm text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition line-clamp-2">
                    {post.title}
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2">
                    {post.excerpt}
                  </p>
                </div>
              </div>

              <div className="p-4 pt-0 flex items-center gap-2 text-xs font-semibold text-blue-600 dark:text-blue-400">
                <span>Read Full Article</span>
                <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 9. Final Call To Action */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="p-8 sm:p-12 rounded-3xl bg-gradient-to-r from-blue-700 via-indigo-700 to-purple-800 text-white shadow-2xl text-center space-y-6 relative overflow-hidden">
          <div className="relative z-10 max-w-2xl mx-auto space-y-4">
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight">
              Ready to Upgrade Your Skills?
            </h2>
            <p className="text-sm sm:text-base text-blue-100 leading-relaxed">
              Join Fazal e Mula Academy today. Enroll in verified courses, write code in the browser, practice speaking, and earn your accredited completion certificate.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => {
                  if (currentUser) {
                    navigateTo('courses');
                  } else {
                    openAuthModal('register');
                  }
                }}
                className="px-6 py-3.5 rounded-xl bg-white hover:bg-slate-100 text-slate-900 font-bold text-sm shadow-lg transition transform hover:-translate-y-0.5 flex items-center gap-2"
              >
                Get Started for Free
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => navigateTo('verify-certificate')}
                className="px-6 py-3.5 rounded-xl border border-white/30 hover:bg-white/10 text-white font-bold text-sm transition"
              >
                Verify Existing Certificate
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
