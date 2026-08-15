import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { sampleResources } from '../data/resourcesData';
import {
  Download,
  FileText,
  Search,
  Filter,
  CheckCircle,
  FileCode2,
  FolderArchive,
  BookOpen,
  Sparkles
} from 'lucide-react';

export const ResourcesView: React.FC = () => {
  const { showToast } = useApp();
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const filtered = sampleResources.filter((res) => {
    if (selectedCategory !== 'all' && res.category !== selectedCategory) return false;
    if (search.trim()) {
      const q = search.toLowerCase();
      return res.title.toLowerCase().includes(q) || res.description.toLowerCase().includes(q);
    }
    return true;
  });

  const handleDownload = (title: string, format: string) => {
    const sampleContent = `FAZAL E MULA ACADEMY - ACADEMIC STUDY RESOURCE
Document: ${title}
Format: ${format}
License: Free Educational Distribution
Issued By: Fazal e Mula Academy LMS

Contents Summary:
- Core syntactic definitions and structural paradigms
- High-yield practice exercises with answer keys
- Key terminology and idiomatic language usage
- Step-by-step implementation notes

"Learn Today. Build Tomorrow."`;

    const blob = new Blob([sampleContent], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${title.replace(/[^a-z0-9]/gi, '_').toLowerCase()}.${format.toLowerCase()}`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    showToast(`Downloaded "${title}" successfully!`, 'success');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Header Banner */}
      <div className="p-8 rounded-3xl bg-gradient-to-r from-blue-700 via-indigo-800 to-purple-900 text-white shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 text-xs font-semibold text-blue-100">
            <FolderArchive className="w-3.5 h-3.5" />
            <span>Downloadable Study Library</span>
          </div>
          <h1 className="text-3xl font-black tracking-tight">Free Educational Resources & Notes</h1>
          <p className="text-xs sm:text-sm text-blue-100 max-w-xl">
            Download free syntax cheat sheets, PDF grammar guides, practice worksheets, and code repositories curated by our senior academy instructors.
          </p>
        </div>

        <div className="relative w-full md:w-72">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search resource title or topic..."
            className="w-full pl-10 pr-4 py-2.5 rounded-2xl bg-white text-slate-900 placeholder-slate-400 text-xs font-medium focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex flex-wrap items-center gap-2 border-b border-slate-200 dark:border-slate-800 pb-3">
        {[
          { id: 'all', label: 'All Resources' },
          { id: 'Cheat Sheet', label: '⚡ Cheat Sheets' },
          { id: 'PDF Guide', label: '📄 PDF Guides' },
          { id: 'Worksheet', label: '📝 Worksheets & Drills' },
          { id: 'Code Starter', label: '💻 Code Starters' }
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setSelectedCategory(tab.id)}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition ${
              selectedCategory === tab.id
                ? 'bg-blue-600 text-white'
                : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Resource Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((res) => (
          <div
            key={res.id}
            className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-xs hover:shadow-lg transition flex flex-col justify-between space-y-4 group"
          >
            <div className="space-y-3">
              <div className="flex items-start justify-between gap-2">
                <span className="px-2.5 py-1 rounded-md bg-blue-50 dark:bg-blue-950/40 text-blue-700 dark:text-blue-300 text-[10px] font-bold">
                  {res.category}
                </span>
                <span className="text-[11px] font-mono text-slate-400 uppercase font-semibold">
                  {res.fileFormat} &bull; {res.fileSize}
                </span>
              </div>

              <h3 className="font-bold text-sm text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition">
                {res.title}
              </h3>

              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                {res.description}
              </p>
            </div>

            <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
              <span className="text-[11px] text-slate-400">
                {res.downloadCount.toLocaleString()} downloads
              </span>
              <button
                onClick={() => handleDownload(res.title, res.fileFormat)}
                className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold transition flex items-center gap-1.5 shadow-xs"
              >
                <Download className="w-3.5 h-3.5" />
                Download File
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
