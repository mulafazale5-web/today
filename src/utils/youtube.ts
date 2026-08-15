/**
 * YouTube URL & Playlist Parser and Helper Utilities
 * Fazal e Mula Academy LMS
 */

export interface ParsedYouTubeData {
  videoId: string | null;
  playlistId: string | null;
  isValid: boolean;
  embedUrl: string;
}

/**
 * Extracts YouTube Playlist ID from URLs, query parameters, or raw string.
 * Supports:
 * - https://www.youtube.com/playlist?list=PL...
 * - https://www.youtube.com/watch?v=...&list=PL...
 * - https://youtu.be/...&list=PL...
 * - Raw string starting with PL, RD, UU, FL, etc.
 */
export function extractYouTubePlaylistId(input: string): string | null {
  if (!input) return null;
  const trimmed = input.trim();

  // Check if raw playlist ID format (typically 18 to 40+ chars, often starts with PL, RD, UU, FL, OLAK)
  if (/^[A-Za-z0-9_-]{12,64}$/.test(trimmed) && (trimmed.startsWith('PL') || trimmed.startsWith('RD') || trimmed.startsWith('UU') || trimmed.startsWith('FL') || trimmed.startsWith('OLAK') || trimmed.startsWith('CL'))) {
    return trimmed;
  }

  try {
    const urlObj = new URL(trimmed.startsWith('http') ? trimmed : `https://${trimmed}`);
    const listParam = urlObj.searchParams.get('list');
    if (listParam) {
      return listParam;
    }
  } catch {
    // If not a standard URL, try regex fallback
    const listMatch = trimmed.match(/[?&]list=([A-Za-z0-9_-]+)/i);
    if (listMatch && listMatch[1]) {
      return listMatch[1];
    }
  }

  // General regex for playlist ID in string
  const generalMatch = trimmed.match(/(?:list=|(?:PL|RD|UU|FL|OLAK)[A-Za-z0-9_-]+)([A-Za-z0-9_-]+)?/i);
  if (generalMatch) {
    if (generalMatch[0].startsWith('list=')) {
      return generalMatch[0].replace('list=', '');
    }
    return generalMatch[0];
  }

  return null;
}

/**
 * Extracts YouTube Video ID from various URL patterns or raw string
 */
export function extractYouTubeVideoId(input: string): string | null {
  if (!input) return null;
  const trimmed = input.trim();

  // If already an 11-char ID
  if (/^[A-Za-z0-9_-]{11}$/.test(trimmed)) {
    return trimmed;
  }

  const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;
  const match = trimmed.match(regExp);

  return match && match[2].length === 11 ? match[2] : null;
}

/**
 * Generates an optimized, privacy-respecting YouTube embed URL
 */
export function getYouTubeEmbedUrl({
  videoId,
  playlistId,
  mode = 'video',
  autoplay = false,
  loop = false
}: {
  videoId?: string | null;
  playlistId?: string | null;
  mode?: 'video' | 'playlist';
  autoplay?: boolean;
  loop?: boolean;
}): string {
  const autoplayParam = autoplay ? '1' : '0';
  const loopParam = loop ? '1' : '0';

  if (mode === 'playlist' && playlistId) {
    if (videoId) {
      return `https://www.youtube-nocookie.com/embed/${videoId}?list=${playlistId}&rel=0&modestbranding=1&autoplay=${autoplayParam}&enablejsapi=1`;
    }
    return `https://www.youtube-nocookie.com/embed/videoseries?list=${playlistId}&rel=0&modestbranding=1&autoplay=${autoplayParam}&enablejsapi=1`;
  }

  if (videoId) {
    return `https://www.youtube-nocookie.com/embed/${videoId}?rel=0&modestbranding=1&autoplay=${autoplayParam}&loop=${loopParam}&enablejsapi=1`;
  }

  if (playlistId) {
    return `https://www.youtube-nocookie.com/embed/videoseries?list=${playlistId}&rel=0&modestbranding=1&autoplay=${autoplayParam}&enablejsapi=1`;
  }

  // Fallback default
  return `https://www.youtube-nocookie.com/embed/W6NZfCO5SIk?rel=0&modestbranding=1`;
}

/**
 * Curated YouTube playlists for quick selection by instructors
 */
export const CURATED_PLAYLISTS = [
  {
    title: 'Modern JavaScript (ES6+ & DOM)',
    playlistId: 'PLillGF-RfqbbnEGy3ROiLWk7JMCuSyurX',
    category: 'Programming',
    instructor: 'Traversy Media'
  },
  {
    title: 'React 18 & Modern Frontend Architecture',
    playlistId: 'PL4cUpcA80x4nA9b9pW8e6I3bKx7qB8uBv',
    category: 'Programming',
    instructor: 'Dave Gray'
  },
  {
    title: 'Python for Beginners & Data Foundations',
    playlistId: 'PL-osiE80TeTt2d9bfVyTiXJA-UTHn6WwU',
    category: 'Programming',
    instructor: 'Corey Schafer'
  },
  {
    title: 'Full-Stack Web Development Bootcamp (MERN)',
    playlistId: 'PLillGF-RfqbZ2ybcoD2OamnhcwgzxLecM',
    category: 'Programming',
    instructor: 'Traversy Media'
  },
  {
    title: 'Database Architecture & SQL Mastery',
    playlistId: 'PLBlnK6fEyqRhqJPDXcvYzA1Iqi9aT5f64',
    category: 'Programming',
    instructor: 'Neso Academy'
  },
  {
    title: 'Git, GitHub & Version Control Workflows',
    playlistId: 'PL4cUpcA80x4Nm4nTW_8n7A5HhB9V0fHqR',
    category: 'Programming',
    instructor: 'Dave Gray'
  },
  {
    title: 'Spoken English & Pronunciation Masterclass',
    playlistId: 'PL3480B225E03EB9E7',
    category: 'English',
    instructor: "Rachel's English"
  },
  {
    title: 'English Grammar & Tense Mastery',
    playlistId: 'PL49DDA8A5CECE6132',
    category: 'English',
    instructor: 'Anglo-Link'
  },
  {
    title: 'Professional Business Writing & Correspondence',
    playlistId: 'PLV_jTqZ6jQYvD4i1sR06s8lM0R_gR_jF0',
    category: 'English',
    instructor: 'Oxford Online English'
  }
];
