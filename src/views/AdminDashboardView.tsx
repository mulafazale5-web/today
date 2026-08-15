import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import {
  Shield,
  BookOpen,
  Users,
  Award,
  Plus,
  Trash2,
  TrendingUp,
  ExternalLink,
  Youtube,
  ListMusic,
  Settings2,
  Sparkles,
  Check
} from 'lucide-react';
import { Course } from '../types';
import { PlaylistEmbedModal } from '../components/PlaylistEmbedModal';
import { extractYouTubePlaylistId, CURATED_PLAYLISTS } from '../utils/youtube';

export const AdminDashboardView: React.FC = () => {
  const { courses, addCourse, updateCourse, deleteCourse, currentUser, certificates, navigateTo, showToast } = useApp();

  const [activeTab, setActiveTab] = useState<'courses' | 'certificates' | 'students'>('courses');
  const [showAddCourseModal, setShowAddCourseModal] = useState(false);
  const [editingPlaylistCourse, setEditingPlaylistCourse] = useState<Course | null>(null);

  // New Course Form State
  const [title, setTitle] = useState('');
  const [shortDesc, setShortDesc] = useState('');
  const [category, setCategory] = useState<'programming' | 'english'>('programming');
  const [subCategory, setSubCategory] = useState('Full-Stack Web');
  const [difficulty, setDifficulty] = useState<'Beginner' | 'Intermediate' | 'Advanced'>('Beginner');
  const [durationHours, setDurationHours] = useState(12);
  const [youtubeId, setYoutubeId] = useState('W6NZfCO5SIk');
  const [playlistInput, setPlaylistInput] = useState('');
  const [playlistTitle, setPlaylistTitle] = useState('');
  const [thumbnail] = useState('https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800&auto=format&fit=crop&q=80');

  const totalStudents = courses.reduce((acc, c) => acc + c.studentCount, 0);

  const handleCreateCourse = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !shortDesc) {
      showToast('Please enter course title and description', 'warning');
      return;
    }

    const playlistId = playlistInput ? extractYouTubePlaylistId(playlistInput) : undefined;

    const newCourseObj: Course = {
      id: `course-${Date.now()}`,
      title,
      slug: title.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
      category,
      subCategory,
      shortDescription: shortDesc,
      description: `${shortDesc}\n\nThis comprehensive curriculum includes in-depth YouTube video masterclasses, downloadable study notes, milestone quizzes, and verifiable certification.`,
      thumbnail,
      durationHours: Number(durationHours) || 10,
      difficulty,
      youtubePlaylistId: playlistId || undefined,
      playlistTitle: playlistTitle || undefined,
      instructor: {
        id: currentUser?.id || 'inst-1',
        name: currentUser?.name || 'Prof. Fazal e Mula',
        title: 'Senior Academy Educator',
        avatar: currentUser?.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&auto=format&fit=crop&q=80',
        bio: 'Senior academic director specializing in practical computer science and communication.'
      },
      rating: 5.0,
      reviewCount: 1,
      studentCount: 1,
      isFeatured: true,
      isPopular: false,
      isPremium: false,
      price: 0,
      learningObjectives: [
        'Master core fundamentals from scratch',
        'Build real-world portfolio capstones',
        'Pass comprehensive knowledge assessments'
      ],
      requirements: ['Basic computer and internet connection', 'Dedication to complete exercises'],
      modules: [
        {
          id: `mod-${Date.now()}-1`,
          title: 'Module 1: Foundations & Core Principles',
          description: 'Core concepts and implementation workflows.',
          order: 1,
          lessons: [
            {
              id: `les-${Date.now()}-1`,
              title: 'Lesson 1: Introduction & Overview',
              description: 'Welcome and environment setup overview.',
              durationMinutes: 18,
              order: 1,
              youtubeVideoId: youtubeId,
              note: {
                title: 'Introduction Notes',
                content: 'Welcome to this curriculum track. Follow along with the video and complete the exercises.',
                keyPoints: ['Understand core setup', 'Follow practical examples'],
                codeSnippets: []
              }
            }
          ]
        }
      ],
      createdAt: new Date().toISOString().split('T')[0],
      updatedAt: new Date().toISOString().split('T')[0]
    };

    addCourse(newCourseObj);
    setShowAddCourseModal(false);
    setTitle('');
    setShortDesc('');
    setPlaylistInput('');
    setPlaylistTitle('');
  };

  const handleSavePlaylistModal = (playlistId: string, title?: string) => {
    if (editingPlaylistCourse) {
      updateCourse(editingPlaylistCourse.id, {
        youtubePlaylistId: playlistId || undefined,
        playlistTitle: title || undefined
      });
      setEditingPlaylistCourse(null);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Header Banner */}
      <div className="p-8 rounded-3xl bg-gradient-to-r from-purple-900 via-indigo-900 to-slate-900 text-white shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 text-xs font-semibold text-purple-200">
            <Shield className="w-3.5 h-3.5" />
            <span>Faculty & Administration Portal</span>
          </div>
          <h1 className="text-3xl font-black tracking-tight">LMS Administration & Analytics</h1>
          <p className="text-xs sm:text-sm text-purple-200/90 max-w-xl">
            Manage Academy course tracks, embed seamless YouTube curriculum playlists, monitor student enrollment metrics, and inspect digital certificates.
          </p>
        </div>

        <button
          onClick={() => setShowAddCourseModal(true)}
          className="px-5 py-3 rounded-2xl bg-white text-purple-950 hover:bg-purple-50 font-bold text-xs shadow-md transition flex items-center gap-2 shrink-0 self-start md:self-auto"
        >
          <Plus className="w-4 h-4" /> Add New Course
        </button>
      </div>

      {/* Stats Bar */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-xs flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-purple-50 dark:bg-purple-950/50 text-purple-600 dark:text-purple-400 flex items-center justify-center">
            <BookOpen className="w-6 h-6" />
          </div>
          <div>
            <div className="text-2xl font-black text-slate-900 dark:text-white">
              {courses.length}
            </div>
            <div className="text-xs text-slate-500 font-medium">Active Courses</div>
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-xs flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-blue-50 dark:bg-blue-950/50 text-blue-600 dark:text-blue-400 flex items-center justify-center">
            <Users className="w-6 h-6" />
          </div>
          <div>
            <div className="text-2xl font-black text-slate-900 dark:text-white">
              {totalStudents.toLocaleString()}
            </div>
            <div className="text-xs text-slate-500 font-medium">Total Enrollments</div>
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-xs flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-amber-50 dark:bg-amber-950/50 text-amber-600 dark:text-amber-400 flex items-center justify-center">
            <Award className="w-6 h-6" />
          </div>
          <div>
            <div className="text-2xl font-black text-slate-900 dark:text-white">
              {certificates.length + 18450}
            </div>
            <div className="text-xs text-slate-500 font-medium">Issued Certificates</div>
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-xs flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-red-50 dark:bg-red-950/50 text-red-600 dark:text-red-400 flex items-center justify-center">
            <Youtube className="w-6 h-6" />
          </div>
          <div>
            <div className="text-2xl font-black text-slate-900 dark:text-white">
              {courses.filter((c) => !!c.youtubePlaylistId).length}
            </div>
            <div className="text-xs text-slate-500 font-medium">Playlists Embedded</div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-2 border-b border-slate-200 dark:border-slate-800 pb-2">
        <button
          onClick={() => setActiveTab('courses')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition flex items-center gap-2 ${
            activeTab === 'courses'
              ? 'bg-purple-600 text-white'
              : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
          }`}
        >
          <BookOpen className="w-3.5 h-3.5" />
          Course Catalog & Playlists ({courses.length})
        </button>
        <button
          onClick={() => setActiveTab('certificates')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition flex items-center gap-2 ${
            activeTab === 'certificates'
              ? 'bg-purple-600 text-white'
              : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
          }`}
        >
          <Award className="w-3.5 h-3.5" />
          Issued Certificates Registry
        </button>
      </div>

      {/* TAB 1: Course Management Table */}
      {activeTab === 'courses' && (
        <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-xs overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800 text-slate-400 font-bold uppercase tracking-wider">
                <th className="pb-3">Course Title</th>
                <th className="pb-3">Category</th>
                <th className="pb-3">Curriculum Playlist</th>
                <th className="pb-3">Enrolled</th>
                <th className="pb-3">Rating</th>
                <th className="pb-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {courses.map((c) => (
                <tr key={c.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition">
                  <td className="py-3.5 pr-4">
                    <div className="flex items-center gap-3">
                      <img
                        src={c.thumbnail}
                        alt={c.title}
                        referrerPolicy="no-referrer"
                        className="w-10 h-10 rounded-lg object-cover"
                      />
                      <div>
                        <div className="font-bold text-slate-900 dark:text-white line-clamp-1">{c.title}</div>
                        <div className="text-[11px] text-slate-400">{c.instructor.name}</div>
                      </div>
                    </div>
                  </td>
                  <td className="py-3.5 capitalize font-semibold text-slate-700 dark:text-slate-300">
                    {c.category}
                  </td>
                  <td className="py-3.5">
                    {c.youtubePlaylistId ? (
                      <div className="flex items-center gap-1.5">
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-red-50 dark:bg-red-950/40 text-red-600 dark:text-red-400 border border-red-200 dark:border-red-800 flex items-center gap-1">
                          <Youtube className="w-3 h-3" /> Embedded
                        </span>
                        <button
                          type="button"
                          onClick={() => setEditingPlaylistCourse(c)}
                          className="text-[10px] text-blue-600 dark:text-blue-400 hover:underline"
                        >
                          Edit
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setEditingPlaylistCourse(c)}
                        className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-slate-100 dark:bg-slate-800 text-slate-500 hover:text-blue-600 hover:bg-blue-50 transition flex items-center gap-1"
                      >
                        <Plus className="w-3 h-3" /> Embed Playlist
                      </button>
                    )}
                  </td>
                  <td className="py-3.5 font-bold text-slate-900 dark:text-white">
                    {c.studentCount.toLocaleString()}
                  </td>
                  <td className="py-3.5 font-semibold text-amber-500">{c.rating} ★</td>
                  <td className="py-3.5 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button
                        type="button"
                        onClick={() => setEditingPlaylistCourse(c)}
                        className="p-1.5 rounded-lg text-slate-400 hover:text-red-600 hover:bg-slate-100 dark:hover:bg-slate-800"
                        title="Configure YouTube Playlist"
                      >
                        <ListMusic className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => navigateTo('course-details', { courseId: c.id })}
                        className="p-1.5 rounded-lg text-slate-400 hover:text-blue-600 hover:bg-slate-100 dark:hover:bg-slate-800"
                        title="View Course"
                      >
                        <ExternalLink className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => deleteCourse(c.id)}
                        className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-slate-100 dark:hover:bg-slate-800"
                        title="Delete Course"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* TAB 2: Certificates Log */}
      {activeTab === 'certificates' && (
        <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-xs space-y-4">
          <h3 className="font-bold text-sm text-slate-900 dark:text-white">
            Digital Certificate Audit Log
          </h3>
          <div className="divide-y divide-slate-100 dark:divide-slate-800 text-xs">
            {certificates.map((cert) => (
              <div key={cert.id} className="py-3 flex items-center justify-between">
                <div>
                  <div className="font-bold text-slate-900 dark:text-white">{cert.studentName}</div>
                  <div className="text-[11px] text-slate-400">
                    {cert.courseTitle} &bull; Issued {cert.issueDate}
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className="font-mono text-blue-600 dark:text-blue-400 font-bold">
                    {cert.id}
                  </span>
                  <span className="px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300 font-semibold text-[10px]">
                    Active
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Add Course Modal */}
      {showAddCourseModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div className="bg-white dark:bg-slate-900 rounded-3xl max-w-lg w-full p-6 sm:p-8 border border-slate-200 dark:border-slate-800 shadow-2xl space-y-4 max-h-[90vh] overflow-y-auto">
            <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Plus className="w-5 h-5 text-purple-600" />
              Create New Academy Course
            </h2>

            <form onSubmit={handleCreateCourse} className="space-y-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Course Title *
                </label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. Next.js 15 & Server Components"
                  className="w-full px-3.5 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs text-slate-900 dark:text-white"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Short Description *
                </label>
                <textarea
                  rows={2}
                  required
                  value={shortDesc}
                  onChange={(e) => setShortDesc(e.target.value)}
                  placeholder="Brief curriculum overview..."
                  className="w-full p-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs text-slate-900 dark:text-white"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Category
                  </label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value as any)}
                    className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs text-slate-900 dark:text-white"
                  >
                    <option value="programming">Programming</option>
                    <option value="english">English</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Difficulty
                  </label>
                  <select
                    value={difficulty}
                    onChange={(e) => setDifficulty(e.target.value as any)}
                    className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs text-slate-900 dark:text-white"
                  >
                    <option value="Beginner">Beginner</option>
                    <option value="Intermediate">Intermediate</option>
                    <option value="Advanced">Advanced</option>
                  </select>
                </div>
              </div>

              {/* YouTube Video ID */}
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Default YouTube Video ID
                </label>
                <input
                  type="text"
                  value={youtubeId}
                  onChange={(e) => setYoutubeId(e.target.value)}
                  placeholder="e.g. W6NZfCO5SIk or dGcsHMXbSOA"
                  className="w-full px-3.5 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs text-slate-900 dark:text-white font-mono"
                />
              </div>

              {/* YouTube Playlist Embed Option */}
              <div className="p-3.5 rounded-2xl bg-red-50/50 dark:bg-red-950/20 border border-red-200 dark:border-red-900/40 space-y-2">
                <label className="block text-xs font-bold text-red-900 dark:text-red-300 flex items-center gap-1.5">
                  <Youtube className="w-4 h-4 text-red-600 dark:text-red-400" />
                  YouTube Curriculum Playlist (URL or ID)
                </label>
                <input
                  type="text"
                  value={playlistInput}
                  onChange={(e) => setPlaylistInput(e.target.value)}
                  placeholder="e.g. https://www.youtube.com/playlist?list=PLillGF-RfqbbnEGy3ROiLWk7JMCuSyurX"
                  className="w-full px-3.5 py-2 rounded-xl bg-white dark:bg-slate-800 border border-red-200 dark:border-red-800 text-xs text-slate-900 dark:text-white font-mono"
                />
                <p className="text-[11px] text-slate-500 dark:text-slate-400">
                  Embeds the full continuous playlist player directly into the classroom interface.
                </p>
              </div>

              <div className="flex items-center justify-end gap-2 pt-3">
                <button
                  type="button"
                  onClick={() => setShowAddCourseModal(false)}
                  className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-100"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-purple-600 hover:bg-purple-700 text-white text-xs font-bold transition shadow-sm"
                >
                  Publish to LMS Catalog
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Playlist Embed Modal */}
      {editingPlaylistCourse && (
        <PlaylistEmbedModal
          isOpen={!!editingPlaylistCourse}
          onClose={() => setEditingPlaylistCourse(null)}
          course={editingPlaylistCourse}
          onSavePlaylist={handleSavePlaylistModal}
        />
      )}
    </div>
  );
};
