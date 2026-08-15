import React from 'react';
import { useApp } from '../context/AppContext';
import {
  Calendar,
  Clock,
  ArrowLeft,
  Share2,
  ArrowRight
} from 'lucide-react';

export const BlogPostDetailView: React.FC = () => {
  const { blogPosts, activeBlogPostId, navigateTo, showToast } = useApp();

  const post = blogPosts.find((p) => p.id === activeBlogPostId) || blogPosts[0];

  const handleShare = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      showToast('Article link copied to clipboard!', 'success');
    }
  };

  return (
    <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Back Button */}
      <button
        onClick={() => navigateTo('blog')}
        className="inline-flex items-center gap-2 text-xs font-bold text-slate-500 hover:text-blue-600 transition"
      >
        <ArrowLeft className="w-4 h-4" /> Back to All Articles
      </button>

      {/* Article Header */}
      <div className="space-y-4">
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <span className="px-2.5 py-1 rounded-md font-bold uppercase tracking-wider bg-blue-600 text-white">
            {post.category}
          </span>
          <span className="text-slate-400">&bull;</span>
          <span className="text-slate-500 dark:text-slate-400 flex items-center gap-1">
            <Clock className="w-3.5 h-3.5" />
            {post.readTimeMinutes} min read
          </span>
          <span className="text-slate-400">&bull;</span>
          <span className="text-slate-500 dark:text-slate-400 flex items-center gap-1">
            <Calendar className="w-3.5 h-3.5" />
            {post.publishedAt}
          </span>
        </div>

        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 dark:text-white tracking-tight leading-tight">
          {post.title}
        </h1>

        {/* Author Metadata Bar */}
        <div className="flex items-center justify-between py-4 border-y border-slate-200 dark:border-slate-800">
          <div className="flex items-center gap-3">
            <img
              src={post.author.avatar}
              alt={post.author.name}
              referrerPolicy="no-referrer"
              className="w-11 h-11 rounded-full object-cover border-2 border-blue-500"
            />
            <div>
              <div className="text-sm font-bold text-slate-900 dark:text-white">
                {post.author.name}
              </div>
              <div className="text-xs text-slate-500 dark:text-slate-400">
                {post.author.role} &bull; Fazal e Mula Academy
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleShare}
              className="p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300 transition"
              title="Share article"
            >
              <Share2 className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Cover Image */}
      <div className="rounded-3xl overflow-hidden shadow-2xl border border-slate-200 dark:border-slate-800 max-h-[420px]">
        <img
          src={post.coverImage}
          alt={post.title}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Main Article Content */}
      <div className="p-6 sm:p-10 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-xs space-y-6">
        <div className="text-base text-slate-700 dark:text-slate-200 leading-relaxed space-y-6">
          <p className="text-lg font-medium text-slate-800 dark:text-slate-100 italic border-l-4 border-blue-600 pl-4 py-1">
            {post.excerpt}
          </p>

          <div className="space-y-4 whitespace-pre-line text-sm sm:text-base leading-relaxed">
            {post.content}
          </div>
        </div>

        {/* Tags */}
        <div className="pt-6 border-t border-slate-100 dark:border-slate-800 flex flex-wrap items-center gap-2">
          {post.tags.map((tag) => (
            <span
              key={tag}
              className="px-3 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-semibold"
            >
              #{tag}
            </span>
          ))}
        </div>
      </div>

      {/* Recommended Courses Banner */}
      <div className="p-8 rounded-3xl bg-gradient-to-r from-blue-700 to-indigo-800 text-white shadow-xl flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div className="space-y-1">
          <h3 className="text-xl font-black">Want to master this topic hands-on?</h3>
          <p className="text-xs sm:text-sm text-blue-100">
            Explore our connected course tracks with video classrooms and certified assessments.
          </p>
        </div>
        <button
          onClick={() => navigateTo('courses')}
          className="px-5 py-3 rounded-xl bg-white text-slate-900 hover:bg-blue-50 font-bold text-xs shadow-md transition flex items-center gap-2 shrink-0 self-start sm:self-auto"
        >
          Explore Courses <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </article>
  );
};
