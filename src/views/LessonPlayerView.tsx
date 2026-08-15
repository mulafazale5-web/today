import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import {
  Play,
  CheckCircle,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Download,
  BookOpen,
  FileEdit,
  HelpCircle,
  FolderDown,
  Award,
  Copy,
  Check,
  Code,
  Youtube,
  ListMusic,
  ExternalLink,
  Settings2,
  Sparkles,
  Layers,
  Repeat
} from 'lucide-react';
import { ProgressBar } from '../components/ProgressBar';
import { PlaylistEmbedModal } from '../components/PlaylistEmbedModal';
import { getYouTubeEmbedUrl } from '../utils/youtube';

export const LessonPlayerView: React.FC = () => {
  const {
    courses,
    activeCourseId,
    activeLessonId,
    userProgress,
    markLessonComplete,
    markLessonIncomplete,
    navigateTo,
    studentNotes,
    savePersonalNote,
    updateCourse,
    showToast
  } = useApp();

  const [activeTab, setActiveTab] = useState<'notes' | 'mynotes' | 'quiz' | 'resources'>('notes');
  const [copiedCodeIndex, setCopiedCodeIndex] = useState<number | null>(null);
  const [sidebarTab, setSidebarTab] = useState<'curriculum' | 'playlist'>('curriculum');

  // YouTube Playlist mode state: 'lesson' for individual lesson video, 'playlist' for embedded continuous playlist
  const [playerMode, setPlayerMode] = useState<'lesson' | 'playlist'>('lesson');
  const [showPlaylistModal, setShowPlaylistModal] = useState(false);
  const [autoAdvance, setAutoAdvance] = useState(true);

  // My Notes form state
  const [myNoteTitle, setMyNoteTitle] = useState('');
  const [myNoteContent, setMyNoteContent] = useState('');

  const course = courses.find((c) => c.id === activeCourseId) || courses[0];

  // Flatten all lessons to enable clean next/prev navigation
  const allLessons = course.modules.flatMap((m) => m.lessons);
  const currentLessonIndex = allLessons.findIndex((l) => l.id === activeLessonId);
  const currentLesson = allLessons[currentLessonIndex >= 0 ? currentLessonIndex : 0] || allLessons[0];

  const currentCourseProgress = userProgress[course.id] || {
    courseId: course.id,
    userId: 'guest',
    completedLessons: [],
    lastAccessedAt: new Date().toISOString(),
    quizResults: {},
    assignmentSubmissions: {},
    finalAssessmentPassed: false,
    percentage: 0
  };

  const isCompleted = currentCourseProgress.completedLessons.includes(currentLesson.id);

  // Load existing personal note for this lesson if available
  useEffect(() => {
    const existing = studentNotes.find((n) => n.courseId === course.id && n.lessonId === currentLesson.id);
    if (existing) {
      setMyNoteTitle(existing.title);
      setMyNoteContent(existing.content);
    } else {
      setMyNoteTitle(`${currentLesson.title} - Notes`);
      setMyNoteContent('');
    }
  }, [currentLesson.id, course.id, studentNotes]);

  const handlePrevLesson = () => {
    if (currentLessonIndex > 0) {
      const prevLesson = allLessons[currentLessonIndex - 1];
      navigateTo('lesson-player', { courseId: course.id, lessonId: prevLesson.id });
    }
  };

  const handleNextLesson = () => {
    if (currentLessonIndex < allLessons.length - 1) {
      const nextLesson = allLessons[currentLessonIndex + 1];
      navigateTo('lesson-player', { courseId: course.id, lessonId: nextLesson.id });
    }
  };

  const handleToggleComplete = () => {
    if (isCompleted) {
      markLessonIncomplete(course.id, currentLesson.id);
    } else {
      markLessonComplete(course.id, currentLesson.id);
    }
  };

  const handleCopyCode = (code: string, index: number) => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(code);
      setCopiedCodeIndex(index);
      showToast('Code snippet copied to clipboard!', 'success');
      setTimeout(() => setCopiedCodeIndex(null), 2500);
    }
  };

  const handleSaveMyNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!myNoteContent.trim()) {
      showToast('Please enter note contents before saving', 'warning');
      return;
    }
    const existing = studentNotes.find((n) => n.courseId === course.id && n.lessonId === currentLesson.id);
    savePersonalNote(course.id, currentLesson.id, myNoteTitle || currentLesson.title, myNoteContent, ['LessonNote'], existing?.id);
  };

  const handleSavePlaylistEmbed = (playlistId: string, playlistTitle?: string) => {
    updateCourse(course.id, {
      youtubePlaylistId: playlistId || undefined,
      playlistTitle: playlistTitle || undefined
    });
    if (playlistId) {
      setPlayerMode('playlist');
      showToast(`YouTube curriculum playlist embedded successfully!`, 'success', 'Playlist Connected');
    } else {
      setPlayerMode('lesson');
      showToast(`YouTube playlist disconnected. Switched to single lesson mode.`, 'info');
    }
  };

  const handleDownloadNotes = () => {
    const notesText = `================================================
FAZAL E MULA ACADEMY - LESSON READING NOTES
================================================
Course: ${course.title}
Lesson: ${currentLesson.title}
Instructor: ${course.instructor.name}
------------------------------------------------

OVERVIEW:
${currentLesson.note.content}

KEY CONCEPTS:
${currentLesson.note.keyPoints.map((kp, i) => `${i + 1}. ${kp}`).join('\n')}

CODE EXAMPLES:
${(currentLesson.note.codeSnippets || []).map((cs, i) => `--- [Example ${i + 1} (${cs.language})] ---\n${cs.code}\n`).join('\n')}

PRACTICE QUESTIONS:
${(currentLesson.note.practiceQuestions || []).map((pq, i) => `Q${i + 1}: ${pq.question}\nA: ${pq.answer}`).join('\n\n')}

Platform: Fazal e Mula Academy (Learn Today. Build Tomorrow.)
`;

    const blob = new Blob([notesText], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${currentLesson.title.replace(/[^a-z0-9]/gi, '_').toLowerCase()}_notes.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    showToast('Lesson notes downloaded successfully!', 'success', 'Notes Downloaded');
  };

  // Determine current iframe embed URL based on active player mode
  const embedUrl = getYouTubeEmbedUrl({
    videoId: currentLesson.youtubeVideoId,
    playlistId: course.youtubePlaylistId,
    mode: playerMode === 'playlist' && course.youtubePlaylistId ? 'playlist' : 'video',
    autoplay: false
  });

  return (
    <div className="bg-slate-950 text-white min-h-[calc(100vh-4rem)] flex flex-col">
      {/* Top Classroom Control Header */}
      <div className="bg-slate-900 border-b border-slate-800 px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigateTo('course-details', { courseId: course.id })}
            className="p-1.5 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-white transition"
            title="Back to Course Details"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[11px] text-blue-400 font-bold uppercase tracking-wider">
                {course.title}
              </span>
              {course.youtubePlaylistId && (
                <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-red-500/10 text-red-400 border border-red-500/30 flex items-center gap-1">
                  <Youtube className="w-3 h-3" /> YouTube Playlist
                </span>
              )}
            </div>
            <h1 className="text-sm sm:text-base font-bold text-white line-clamp-1">
              {currentLesson.title}
            </h1>
          </div>
        </div>

        {/* Course Progress Top Widget */}
        <div className="flex items-center gap-4 w-full sm:w-auto justify-between sm:justify-end">
          <div className="hidden md:flex items-center gap-3">
            <div className="text-right text-xs">
              <div className="text-slate-400">Course Completion</div>
              <div className="font-bold text-emerald-400">{currentCourseProgress.percentage}% Complete</div>
            </div>
            <div className="w-28">
              <ProgressBar progress={currentCourseProgress.percentage} height="h-2" />
            </div>
          </div>

          <button
            onClick={handleToggleComplete}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold transition flex items-center gap-2 shadow-sm ${
              isCompleted
                ? 'bg-emerald-600 hover:bg-emerald-700 text-white'
                : 'bg-blue-600 hover:bg-blue-700 text-white'
            }`}
          >
            {isCompleted ? (
              <>
                <CheckCircle className="w-4 h-4" />
                Completed
              </>
            ) : (
              <>
                <CheckCircle2 className="w-4 h-4" />
                Mark as Completed
              </>
            )}
          </button>
        </div>
      </div>

      {/* Main Dual-Column LMS Classroom */}
      <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 overflow-hidden">
        {/* Left Column: Video & Lesson Tab Content */}
        <div className="lg:col-span-8 overflow-y-auto p-4 sm:p-6 space-y-5">
          {/* YouTube Video Player Embed Container */}
          <div className="space-y-3">
            <div className="relative w-full aspect-video rounded-2xl overflow-hidden bg-black border border-slate-800 shadow-2xl">
              <iframe
                key={embedUrl}
                className="w-full h-full"
                src={embedUrl}
                title={currentLesson.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              />
            </div>

            {/* YouTube Playlist Integration Bar */}
            <div className="p-3.5 rounded-2xl bg-slate-900 border border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-md">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-red-600/20 text-red-400 border border-red-500/30 flex items-center justify-center shrink-0">
                  <Youtube className="w-5 h-5" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-white">
                      {playerMode === 'playlist' && course.youtubePlaylistId
                        ? (course.playlistTitle || 'Continuous YouTube Curriculum Playlist')
                        : 'Single Lesson Video Stream'}
                    </span>
                    {playerMode === 'playlist' && (
                      <span className="px-1.5 py-0.5 rounded text-[10px] font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                        Continuous Mode
                      </span>
                    )}
                  </div>
                  <div className="text-[11px] text-slate-400">
                    {course.youtubePlaylistId ? (
                      <span>Playlist ID: <code className="font-mono text-slate-300">{course.youtubePlaylistId}</code></span>
                    ) : (
                      <span>No custom playlist embedded yet</span>
                    )}
                  </div>
                </div>
              </div>

              {/* Mode Switcher & Playlist Actions */}
              <div className="flex items-center gap-2 shrink-0">
                {course.youtubePlaylistId ? (
                  <div className="flex items-center p-1 rounded-xl bg-slate-950 border border-slate-800">
                    <button
                      type="button"
                      onClick={() => {
                        setPlayerMode('lesson');
                        showToast('Switched to Single Lesson Video player', 'info');
                      }}
                      className={`px-2.5 py-1 rounded-lg text-xs font-bold transition flex items-center gap-1.5 ${
                        playerMode === 'lesson'
                          ? 'bg-blue-600 text-white shadow-xs'
                          : 'text-slate-400 hover:text-slate-200'
                      }`}
                    >
                      <Play className="w-3 h-3" />
                      Lesson
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setPlayerMode('playlist');
                        showToast('Switched to Continuous YouTube Playlist mode', 'success');
                      }}
                      className={`px-2.5 py-1 rounded-lg text-xs font-bold transition flex items-center gap-1.5 ${
                        playerMode === 'playlist'
                          ? 'bg-red-600 text-white shadow-xs'
                          : 'text-slate-400 hover:text-slate-200'
                      }`}
                    >
                      <ListMusic className="w-3 h-3" />
                      Playlist
                    </button>
                  </div>
                ) : null}

                <button
                  type="button"
                  onClick={() => setShowPlaylistModal(true)}
                  className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold transition flex items-center gap-1.5 border border-slate-700"
                  title="Configure or embed YouTube Playlist"
                >
                  <Settings2 className="w-3.5 h-3.5 text-blue-400" />
                  {course.youtubePlaylistId ? 'Edit Playlist' : 'Embed Playlist'}
                </button>

                {course.youtubePlaylistId && (
                  <a
                    href={`https://www.youtube.com/playlist?list=${course.youtubePlaylistId}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition border border-slate-700"
                    title="Open Playlist on YouTube"
                  >
                    <ExternalLink className="w-4 h-4" />
                  </a>
                )}
              </div>
            </div>
          </div>

          {/* Video Player Navigation Controls */}
          <div className="flex flex-wrap items-center justify-between gap-3 p-3.5 rounded-xl bg-slate-900 border border-slate-800">
            <button
              onClick={handlePrevLesson}
              disabled={currentLessonIndex === 0}
              className={`px-3.5 py-2 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition ${
                currentLessonIndex === 0
                  ? 'text-slate-600 cursor-not-allowed'
                  : 'text-slate-300 hover:text-white hover:bg-slate-800'
              }`}
            >
              <ChevronLeft className="w-4 h-4" />
              Previous Lesson
            </button>

            <div className="flex items-center gap-3">
              <span className="text-xs text-slate-400 font-medium">
                Lesson {currentLessonIndex + 1} of {allLessons.length}
              </span>
              <button
                type="button"
                onClick={() => setAutoAdvance(!autoAdvance)}
                className={`text-[11px] font-semibold flex items-center gap-1 px-2 py-0.5 rounded-full transition ${
                  autoAdvance
                    ? 'bg-blue-500/20 text-blue-300 border border-blue-500/30'
                    : 'bg-slate-800 text-slate-500'
                }`}
                title="Toggle continuous auto-advance"
              >
                <Repeat className="w-3 h-3" />
                Auto-Advance: {autoAdvance ? 'ON' : 'OFF'}
              </button>
            </div>

            <button
              onClick={handleNextLesson}
              disabled={currentLessonIndex === allLessons.length - 1}
              className={`px-3.5 py-2 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition ${
                currentLessonIndex === allLessons.length - 1
                  ? 'text-slate-600 cursor-not-allowed'
                  : 'text-slate-300 hover:text-white hover:bg-slate-800'
              }`}
            >
              Next Lesson
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          {/* Interactive Lesson Tabs (Notes, My Notes, Quizzes, Resources) */}
          <div className="space-y-4">
            <div className="flex items-center gap-2 border-b border-slate-800 pb-2 overflow-x-auto">
              <button
                onClick={() => setActiveTab('notes')}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition flex items-center gap-2 shrink-0 ${
                  activeTab === 'notes'
                    ? 'bg-blue-600 text-white'
                    : 'text-slate-400 hover:text-white hover:bg-slate-900'
                }`}
              >
                <BookOpen className="w-3.5 h-3.5" />
                Lesson Notes & Code
              </button>
              <button
                onClick={() => setActiveTab('mynotes')}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition flex items-center gap-2 shrink-0 ${
                  activeTab === 'mynotes'
                    ? 'bg-blue-600 text-white'
                    : 'text-slate-400 hover:text-white hover:bg-slate-900'
                }`}
              >
                <FileEdit className="w-3.5 h-3.5" />
                My Personal Notes
              </button>
              <button
                onClick={() => setActiveTab('quiz')}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition flex items-center gap-2 shrink-0 ${
                  activeTab === 'quiz'
                    ? 'bg-blue-600 text-white'
                    : 'text-slate-400 hover:text-white hover:bg-slate-900'
                }`}
              >
                <HelpCircle className="w-3.5 h-3.5" />
                Practice Quizzes
              </button>
              <button
                onClick={() => setActiveTab('resources')}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition flex items-center gap-2 shrink-0 ${
                  activeTab === 'resources'
                    ? 'bg-blue-600 text-white'
                    : 'text-slate-400 hover:text-white hover:bg-slate-900'
                }`}
              >
                <FolderDown className="w-3.5 h-3.5" />
                Resources
              </button>
            </div>

            {/* TAB 1: Lesson Notes */}
            {activeTab === 'notes' && (
              <div className="bg-slate-900 rounded-2xl p-6 border border-slate-800 space-y-6">
                <div className="flex items-center justify-between">
                  <h2 className="text-base font-bold text-white">
                    {currentLesson.note.title}
                  </h2>
                  <button
                    onClick={handleDownloadNotes}
                    className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold transition flex items-center gap-1.5 border border-slate-700"
                  >
                    <Download className="w-3.5 h-3.5 text-blue-400" />
                    Download Notes (TXT)
                  </button>
                </div>

                <div className="text-xs sm:text-sm text-slate-300 leading-relaxed whitespace-pre-line">
                  {currentLesson.note.content}
                </div>

                {/* Key Concepts */}
                {currentLesson.note.keyPoints.length > 0 && (
                  <div className="space-y-2 pt-2">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-blue-400">
                      Key Takeaways:
                    </h3>
                    <ul className="space-y-1.5 text-xs text-slate-300">
                      {currentLesson.note.keyPoints.map((kp, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                          <span>{kp}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Syntax Highlighted Code Snippets */}
                {currentLesson.note.codeSnippets && currentLesson.note.codeSnippets.length > 0 && (
                  <div className="space-y-4 pt-2">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-indigo-400 flex items-center gap-1.5">
                      <Code className="w-3.5 h-3.5" />
                      Code Example & Syntax:
                    </h3>
                    {currentLesson.note.codeSnippets.map((cs, idx) => (
                      <div key={idx} className="rounded-xl overflow-hidden border border-slate-800 bg-slate-950">
                        <div className="bg-slate-900 px-4 py-2 border-b border-slate-800 flex items-center justify-between">
                          <span className="text-[11px] font-mono text-slate-400 uppercase font-semibold">
                            {cs.language} {cs.caption ? `• ${cs.caption}` : ''}
                          </span>
                          <button
                            onClick={() => handleCopyCode(cs.code, idx)}
                            className="p-1 text-slate-400 hover:text-white text-xs flex items-center gap-1 transition"
                            title="Copy code"
                          >
                            {copiedCodeIndex === idx ? (
                              <span className="text-emerald-400 text-[11px] font-bold flex items-center gap-1">
                                <Check className="w-3 h-3" /> Copied
                              </span>
                            ) : (
                              <span className="text-slate-400 hover:text-slate-200 text-[11px] flex items-center gap-1">
                                <Copy className="w-3 h-3" /> Copy
                              </span>
                            )}
                          </button>
                        </div>
                        <pre className="p-4 text-xs font-mono text-emerald-300 overflow-x-auto leading-relaxed">
                          <code>{cs.code}</code>
                        </pre>
                      </div>
                    ))}
                  </div>
                )}

                {/* Practice Questions */}
                {currentLesson.note.practiceQuestions && currentLesson.note.practiceQuestions.length > 0 && (
                  <div className="space-y-3 pt-2">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-amber-400">
                      Practice Self-Check Questions:
                    </h3>
                    <div className="space-y-2">
                      {currentLesson.note.practiceQuestions.map((pq, i) => (
                        <div key={i} className="p-3.5 rounded-xl bg-slate-950 border border-slate-800/80 space-y-1.5">
                          <div className="text-xs font-bold text-white">{pq.question}</div>
                          <div className="text-xs text-slate-400 bg-slate-900/60 p-2.5 rounded-lg border border-slate-800">
                            <strong className="text-emerald-400 font-semibold">Answer:</strong> {pq.answer}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* TAB 2: My Personal Notes */}
            {activeTab === 'mynotes' && (
              <div className="bg-slate-900 rounded-2xl p-6 border border-slate-800 space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-base font-bold text-white">
                      My Personal Notebook
                    </h2>
                    <p className="text-xs text-slate-400">
                      Notes are securely saved to your student account and synchronized with your Notes Hub.
                    </p>
                  </div>
                </div>

                <form onSubmit={handleSaveMyNote} className="space-y-3">
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">
                      Note Title
                    </label>
                    <input
                      type="text"
                      value={myNoteTitle}
                      onChange={(e) => setMyNoteTitle(e.target.value)}
                      placeholder="e.g. Async patterns & Call stack notes"
                      className="w-full px-3.5 py-2 rounded-xl bg-slate-950 border border-slate-800 text-white placeholder-slate-500 text-xs focus:outline-none focus:border-blue-500"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">
                      Your Lesson Notes & Ideas
                    </label>
                    <textarea
                      rows={8}
                      value={myNoteContent}
                      onChange={(e) => setMyNoteContent(e.target.value)}
                      placeholder="Write your custom reflections, code templates, or grammar reminders here..."
                      className="w-full p-3.5 rounded-xl bg-slate-950 border border-slate-800 text-white placeholder-slate-500 text-xs font-mono focus:outline-none focus:border-blue-500"
                    />
                  </div>

                  <div className="flex items-center justify-between pt-1">
                    <button
                      type="button"
                      onClick={() => navigateTo('notes')}
                      className="text-xs text-blue-400 hover:underline"
                    >
                      View All My Course Notes &rarr;
                    </button>
                    <button
                      type="submit"
                      className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold transition shadow-sm"
                    >
                      Save Note to Notebook
                    </button>
                  </div>
                </form>
              </div>
            )}

            {/* TAB 3: Quizzes */}
            {activeTab === 'quiz' && (
              <div className="bg-slate-900 rounded-2xl p-6 border border-slate-800 space-y-4">
                <h2 className="text-base font-bold text-white">
                  Knowledge Checks & Assessments
                </h2>
                <p className="text-xs text-slate-400">
                  Complete these quizzes to test your comprehension and unlock your official Course Certificate.
                </p>

                <div className="space-y-3 pt-2">
                  {course.modules.map((m) => (
                    m.quiz && (
                      <div
                        key={m.quiz.id}
                        className="p-4 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-between gap-4"
                      >
                        <div>
                          <div className="text-xs font-bold text-white">{m.quiz.title}</div>
                          <div className="text-[11px] text-slate-400">{m.quiz.description}</div>
                          {currentCourseProgress.quizResults[m.quiz.id] && (
                            <div className="text-[11px] text-emerald-400 font-bold mt-1">
                              Passed with {currentCourseProgress.quizResults[m.quiz.id].percentage}% score
                            </div>
                          )}
                        </div>
                        <button
                          onClick={() => navigateTo('quizzes', { courseId: course.id, quizId: m.quiz?.id })}
                          className="px-3.5 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold shrink-0"
                        >
                          {currentCourseProgress.quizResults[m.quiz.id] ? 'Retake Quiz' : 'Start Quiz'}
                        </button>
                      </div>
                    )
                  ))}

                  {course.finalAssessmentQuizId && (
                    <div className="p-4 rounded-xl bg-amber-950/30 border border-amber-800/60 flex items-center justify-between gap-4">
                      <div>
                        <div className="text-xs font-bold text-amber-200 flex items-center gap-1.5">
                          <Award className="w-4 h-4 text-amber-400" />
                          Final Certification Exam
                        </div>
                        <div className="text-[11px] text-amber-300/80">
                          Pass with 80%+ to automatically unlock your verified certificate.
                        </div>
                      </div>
                      <button
                        onClick={() => navigateTo('quizzes', { courseId: course.id, quizId: course.finalAssessmentQuizId })}
                        className="px-3.5 py-1.5 rounded-lg bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold shrink-0"
                      >
                        Take Exam
                      </button>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* TAB 4: Resources */}
            {activeTab === 'resources' && (
              <div className="bg-slate-900 rounded-2xl p-6 border border-slate-800 space-y-4">
                <h2 className="text-base font-bold text-white">
                  Lesson Attachments & Resources
                </h2>
                <p className="text-xs text-slate-400">
                  Download supplementary PDFs, cheat sheets, and source files.
                </p>

                <div className="space-y-2 pt-2">
                  <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <FolderDown className="w-4 h-4 text-blue-400" />
                      <div>
                        <div className="text-xs font-bold text-white">Comprehensive Cheat Sheet (PDF)</div>
                        <div className="text-[11px] text-slate-400">2.4 MB &bull; Verified Academic Resource</div>
                      </div>
                    </div>
                    <button
                      onClick={handleDownloadNotes}
                      className="px-3 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-200"
                    >
                      Download
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Right Sidebar: Curriculum Course & YouTube Playlist Panel */}
        <div className="lg:col-span-4 bg-slate-900/90 border-t lg:border-t-0 lg:border-l border-slate-800 flex flex-col h-full overflow-hidden">
          {/* Sidebar Tabs */}
          <div className="p-3 border-b border-slate-800 flex items-center justify-between bg-slate-950/40">
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => setSidebarTab('curriculum')}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition flex items-center gap-1.5 ${
                  sidebarTab === 'curriculum'
                    ? 'bg-blue-600 text-white'
                    : 'text-slate-400 hover:text-white hover:bg-slate-800'
                }`}
              >
                <Layers className="w-3.5 h-3.5" />
                Curriculum ({allLessons.length})
              </button>
              <button
                type="button"
                onClick={() => setSidebarTab('playlist')}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition flex items-center gap-1.5 ${
                  sidebarTab === 'playlist'
                    ? 'bg-red-600 text-white'
                    : 'text-slate-400 hover:text-white hover:bg-slate-800'
                }`}
              >
                <Youtube className="w-3.5 h-3.5" />
                Playlist Stream
              </button>
            </div>

            <button
              type="button"
              onClick={() => setShowPlaylistModal(true)}
              className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition"
              title="Configure YouTube Playlist"
            >
              <Settings2 className="w-4 h-4" />
            </button>
          </div>

          {/* Progress Header */}
          <div className="p-4 border-b border-slate-800">
            <div className="flex items-center justify-between text-xs">
              <span className="font-bold text-slate-300">
                {currentCourseProgress.completedLessons.length} of {allLessons.length} Completed
              </span>
              <span className="font-bold text-emerald-400">
                {currentCourseProgress.percentage}%
              </span>
            </div>
            <div className="mt-2">
              <ProgressBar progress={currentCourseProgress.percentage} height="h-2" />
            </div>
          </div>

          {/* TAB 1: Curriculum Module View */}
          {sidebarTab === 'curriculum' && (
            <div className="flex-1 overflow-y-auto divide-y divide-slate-800/80">
              {course.modules.map((mod) => (
                <div key={mod.id} className="py-2">
                  <div className="px-4 py-2 text-xs font-bold text-slate-300 bg-slate-950/40">
                    {mod.title}
                  </div>
                  <div className="space-y-0.5 px-2 py-1">
                    {mod.lessons.map((les) => {
                      const isCurrent = les.id === currentLesson.id;
                      const isLessonDone = currentCourseProgress.completedLessons.includes(les.id);
                      return (
                        <div
                          key={les.id}
                          onClick={() => navigateTo('lesson-player', { courseId: course.id, lessonId: les.id })}
                          className={`px-3 py-2.5 rounded-xl text-xs flex items-center justify-between gap-3 cursor-pointer transition ${
                            isCurrent
                              ? 'bg-blue-600/20 text-blue-400 font-bold border border-blue-500/30'
                              : 'text-slate-300 hover:bg-slate-800/60'
                          }`}
                        >
                          <div className="flex items-center gap-2.5 overflow-hidden">
                            {isLessonDone ? (
                              <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                            ) : (
                              <Play className={`w-3.5 h-3.5 shrink-0 ${isCurrent ? 'text-blue-400' : 'text-slate-500'}`} />
                            )}
                            <span className="truncate">{les.title}</span>
                          </div>
                          <span className="text-[11px] text-slate-500 shrink-0">
                            {les.durationMinutes}m
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* TAB 2: YouTube Playlist Stream Panel */}
          {sidebarTab === 'playlist' && (
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              <div className="p-3.5 rounded-2xl bg-slate-950 border border-slate-800 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-white flex items-center gap-1.5">
                    <Youtube className="w-4 h-4 text-red-400" />
                    Embedded Playlist Track
                  </span>
                  <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded-full bg-red-500/10 text-red-300 border border-red-500/20">
                    Live
                  </span>
                </div>
                <p className="text-xs text-slate-300 font-medium">
                  {course.playlistTitle || course.title}
                </p>
                <div className="text-[11px] text-slate-400 flex items-center justify-between pt-1">
                  <span>ID: {course.youtubePlaylistId || 'None'}</span>
                  {course.youtubePlaylistId && (
                    <a
                      href={`https://www.youtube.com/playlist?list=${course.youtubePlaylistId}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-400 hover:underline flex items-center gap-1"
                    >
                      YouTube <ExternalLink className="w-3 h-3" />
                    </a>
                  )}
                </div>
              </div>

              <div className="space-y-1">
                <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400 px-1">
                  Playlist Curriculum Chapters ({allLessons.length}):
                </div>
                {allLessons.map((les, index) => {
                  const isCurrent = les.id === currentLesson.id;
                  const isDone = currentCourseProgress.completedLessons.includes(les.id);
                  return (
                    <div
                      key={les.id}
                      onClick={() => navigateTo('lesson-player', { courseId: course.id, lessonId: les.id })}
                      className={`p-3 rounded-xl text-xs flex items-center justify-between gap-2.5 cursor-pointer transition ${
                        isCurrent
                          ? 'bg-red-950/40 border border-red-500/40 text-red-200'
                          : 'bg-slate-950/70 hover:bg-slate-800 text-slate-300 border border-slate-800/60'
                      }`}
                    >
                      <div className="flex items-center gap-2.5 overflow-hidden">
                        <span className="text-[11px] font-mono text-slate-500 w-4 text-center shrink-0">
                          {index + 1}
                        </span>
                        <div className="overflow-hidden">
                          <div className="font-semibold text-white truncate line-clamp-1">
                            {les.title}
                          </div>
                          <div className="text-[10px] text-slate-400 font-mono">
                            Video ID: {les.youtubeVideoId}
                          </div>
                        </div>
                      </div>
                      <div className="shrink-0 flex items-center gap-2">
                        {isDone && <CheckCircle className="w-3.5 h-3.5 text-emerald-400" />}
                        <span className="text-[10px] text-slate-400 font-mono">
                          {les.durationMinutes}m
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={() => setShowPlaylistModal(true)}
                className="w-full py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold transition flex items-center justify-center gap-2 border border-slate-700"
              >
                <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                Change or Customize Playlist
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Playlist Embed Modal for Instructors & Students */}
      <PlaylistEmbedModal
        isOpen={showPlaylistModal}
        onClose={() => setShowPlaylistModal(false)}
        course={course}
        onSavePlaylist={handleSavePlaylistEmbed}
      />
    </div>
  );
};
