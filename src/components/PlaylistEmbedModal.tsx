import React, { useState, useEffect } from 'react';
import {
  ListMusic,
  X,
  Play,
  Check,
  ExternalLink,
  Sparkles,
  Youtube,
  Info,
  Layers,
  Save
} from 'lucide-react';
import { Course } from '../types';
import { extractYouTubePlaylistId, CURATED_PLAYLISTS } from '../utils/youtube';

interface PlaylistEmbedModalProps {
  isOpen: boolean;
  onClose: () => void;
  course: Course;
  onSavePlaylist: (playlistId: string, playlistTitle?: string) => void;
}

export const PlaylistEmbedModal: React.FC<PlaylistEmbedModalProps> = ({
  isOpen,
  onClose,
  course,
  onSavePlaylist
}) => {
  const [inputValue, setInputValue] = useState(course.youtubePlaylistId || '');
  const [playlistTitle, setPlaylistTitle] = useState(course.playlistTitle || '');
  const [detectedId, setDetectedId] = useState<string | null>(course.youtubePlaylistId || null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'custom' | 'presets'>('custom');

  useEffect(() => {
    if (isOpen) {
      setInputValue(course.youtubePlaylistId || '');
      setPlaylistTitle(course.playlistTitle || '');
      setDetectedId(course.youtubePlaylistId || null);
      setErrorMsg(null);
    }
  }, [isOpen, course]);

  const handleInputChange = (val: string) => {
    setInputValue(val);
    if (!val.trim()) {
      setDetectedId(null);
      setErrorMsg(null);
      return;
    }

    const id = extractYouTubePlaylistId(val);
    if (id) {
      setDetectedId(id);
      setErrorMsg(null);
    } else {
      setDetectedId(null);
      setErrorMsg('Could not detect a valid YouTube Playlist ID or URL. Example: PLillGF-RfqbbnEGy3ROiLWk7JMCuSyurX');
    }
  };

  const handleSelectPreset = (preset: typeof CURATED_PLAYLISTS[0]) => {
    setInputValue(preset.playlistId);
    setPlaylistTitle(preset.title);
    setDetectedId(preset.playlistId);
    setErrorMsg(null);
    setActiveTab('custom');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!detectedId) {
      setErrorMsg('Please enter or select a valid YouTube Playlist ID or URL');
      return;
    }

    onSavePlaylist(detectedId, playlistTitle || undefined);
    onClose();
  };

  const handleRemovePlaylist = () => {
    onSavePlaylist('', '');
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-2xl w-full max-h-[92vh] flex flex-col shadow-2xl overflow-hidden text-white">
        {/* Header */}
        <div className="px-6 py-4 border-b border-slate-800 flex items-center justify-between bg-slate-950/60">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-red-600/20 border border-red-500/30 flex items-center justify-center text-red-400 shadow-xs">
              <Youtube className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-white flex items-center gap-2">
                YouTube Curriculum Playlist Integration
                <span className="text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full bg-red-500/20 text-red-300 border border-red-500/30">
                  Instructor Embed
                </span>
              </h2>
              <p className="text-xs text-slate-400 line-clamp-1">
                Course: <span className="text-blue-400 font-medium">{course.title}</span>
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation Tabs */}
        <div className="px-6 pt-3 border-b border-slate-800 flex items-center gap-3 bg-slate-950/40">
          <button
            type="button"
            onClick={() => setActiveTab('custom')}
            className={`pb-2.5 text-xs font-bold transition border-b-2 flex items-center gap-2 ${
              activeTab === 'custom'
                ? 'border-blue-500 text-blue-400'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <ListMusic className="w-3.5 h-3.5" />
            Custom Playlist Embed
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('presets')}
            className={`pb-2.5 text-xs font-bold transition border-b-2 flex items-center gap-2 ${
              activeTab === 'presets'
                ? 'border-blue-500 text-blue-400'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            Curated Academy Presets ({CURATED_PLAYLISTS.length})
          </button>
        </div>

        {/* Modal Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-5">
          {activeTab === 'custom' ? (
            <form id="playlist-form" onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-1.5 flex items-center justify-between">
                  <span>YouTube Playlist URL or Playlist ID *</span>
                  {detectedId && (
                    <span className="text-[11px] text-emerald-400 font-mono font-bold flex items-center gap-1">
                      <Check className="w-3 h-3" /> Detected ID: {detectedId.slice(0, 16)}...
                    </span>
                  )}
                </label>
                <div className="relative">
                  <input
                    type="text"
                    required
                    value={inputValue}
                    onChange={(e) => handleInputChange(e.target.value)}
                    placeholder="e.g. https://www.youtube.com/playlist?list=PLillGF-RfqbbnEGy3ROiLWk7JMCuSyurX or PL4cUpcA80x4nA9b9pW8e6I3bKx7qB8uBv"
                    className="w-full pl-3.5 pr-10 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white placeholder-slate-500 text-xs font-mono focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                  />
                  {inputValue && (
                    <button
                      type="button"
                      onClick={() => handleInputChange('')}
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-500 hover:text-white text-xs"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  )}
                </div>
                {errorMsg && (
                  <p className="mt-1.5 text-xs text-rose-400 flex items-center gap-1">
                    <Info className="w-3.5 h-3.5 shrink-0" />
                    {errorMsg}
                  </p>
                )}
                <p className="mt-1 text-[11px] text-slate-500">
                  Accepts standard playlist URLs, video series links, or raw playlist identifiers (e.g. starting with <code>PL...</code>).
                </p>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-1.5">
                  Playlist Display Title (Optional)
                </label>
                <input
                  type="text"
                  value={playlistTitle}
                  onChange={(e) => setPlaylistTitle(e.target.value)}
                  placeholder="e.g. Complete JavaScript Bootcamp Series (2026 Masterclass)"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white placeholder-slate-500 text-xs focus:outline-none focus:border-blue-500"
                />
              </div>

              {/* Live Embed Preview */}
              {detectedId && (
                <div className="space-y-2 pt-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-300 flex items-center gap-1.5">
                      <Play className="w-3.5 h-3.5 text-emerald-400" />
                      Live Playlist Continuous Stream Preview:
                    </span>
                    <a
                      href={`https://www.youtube.com/playlist?list=${detectedId}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[11px] text-blue-400 hover:text-blue-300 flex items-center gap-1"
                    >
                      Open on YouTube <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                  <div className="aspect-video w-full rounded-2xl overflow-hidden bg-black border border-slate-800 shadow-lg">
                    <iframe
                      className="w-full h-full"
                      src={`https://www.youtube-nocookie.com/embed/videoseries?list=${detectedId}&rel=0&modestbranding=1&autoplay=0`}
                      title="Playlist Preview"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                      allowFullScreen
                    />
                  </div>
                </div>
              )}

              {/* Feature Benefit Details */}
              <div className="p-3.5 rounded-2xl bg-blue-950/30 border border-blue-800/40 text-xs text-blue-200/90 space-y-1.5">
                <div className="font-bold text-blue-300 flex items-center gap-1.5">
                  <Layers className="w-4 h-4 text-blue-400" />
                  Seamless Continuous Learning Advantages:
                </div>
                <ul className="list-disc list-inside space-y-0.5 text-[11px] text-blue-200/80">
                  <li>Students can toggle between individual lesson videos and the continuous playlist stream.</li>
                  <li>YouTube automatically queues subsequent playlist chapters seamlessly.</li>
                  <li>Integrated lecture notes and milestone quizzes remain synchronized in the LMS side-by-side.</li>
                </ul>
              </div>
            </form>
          ) : (
            <div className="space-y-3">
              <div className="text-xs text-slate-400">
                Choose one of our verified, industry-standard YouTube curriculum playlists curated for this course category:
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {CURATED_PLAYLISTS.map((preset) => {
                  const isSelected = detectedId === preset.playlistId;
                  return (
                    <div
                      key={preset.playlistId}
                      onClick={() => handleSelectPreset(preset)}
                      className={`p-3.5 rounded-2xl border transition cursor-pointer text-left flex flex-col justify-between gap-2 ${
                        isSelected
                          ? 'bg-blue-900/30 border-blue-500 shadow-sm'
                          : 'bg-slate-950 hover:bg-slate-800/80 border-slate-800'
                      }`}
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-slate-800 text-slate-300">
                            {preset.category}
                          </span>
                          {isSelected && (
                            <span className="text-[10px] font-bold text-emerald-400 flex items-center gap-0.5">
                              <Check className="w-3 h-3" /> Active
                            </span>
                          )}
                        </div>
                        <h3 className="text-xs font-bold text-white mt-1.5 line-clamp-2">
                          {preset.title}
                        </h3>
                        <p className="text-[11px] text-slate-400 mt-0.5">
                          By {preset.instructor}
                        </p>
                      </div>
                      <div className="text-[10px] font-mono text-slate-500 truncate">
                        ID: {preset.playlistId}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* Footer Actions */}
        <div className="px-6 py-4 border-t border-slate-800 bg-slate-950/60 flex items-center justify-between gap-3">
          {course.youtubePlaylistId ? (
            <button
              type="button"
              onClick={handleRemovePlaylist}
              className="text-xs text-rose-400 hover:text-rose-300 font-semibold transition"
            >
              Disconnect Playlist
            </button>
          ) : (
            <div />
          )}

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-300 hover:bg-slate-800 transition"
            >
              Cancel
            </button>
            <button
              type="submit"
              form="playlist-form"
              disabled={!detectedId}
              className={`px-5 py-2.5 rounded-xl text-xs font-bold transition flex items-center gap-2 shadow-sm ${
                detectedId
                  ? 'bg-blue-600 hover:bg-blue-700 text-white'
                  : 'bg-slate-800 text-slate-500 cursor-not-allowed'
              }`}
            >
              <Save className="w-3.5 h-3.5" />
              Save & Embed Playlist
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
