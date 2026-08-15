export type UserRole = 'student' | 'instructor' | 'admin';

export interface User {
  id: string;
  name: string;
  email: string;
  username: string;
  role: UserRole;
  avatar: string;
  bio?: string;
  enrolledCourseIds: string[];
  completedCourseIds: string[];
  wishlistCourseIds: string[];
  certificatesEarned: string[]; // Certificate IDs
  totalLearningMinutes: number;
  streakDays: number;
  joinedDate: string;
}

export type CourseCategory = 'programming' | 'english';
export type DifficultyLevel = 'Beginner' | 'Intermediate' | 'Advanced' | 'All Levels';

export interface CodeSnippet {
  language: string;
  code: string;
  caption?: string;
}

export interface LessonNote {
  title: string;
  content: string; // Markdown or rich HTML
  keyPoints: string[];
  codeSnippets?: CodeSnippet[];
  practiceQuestions?: {
    question: string;
    answer: string;
  }[];
  downloadableSummaryUrl?: string;
}

export interface Lesson {
  id: string;
  title: string;
  description: string;
  durationMinutes: number;
  youtubeVideoId: string; // YouTube ID e.g. "dQw4w9WgXcQ" or standard safe embed
  youtubePlaylistId?: string; // Connected YouTube playlist ID e.g. "PLillGF-RfqbbnEGy3ROiLWk7JMCuSyurX"
  playlistIndex?: number;
  videoUrl?: string;
  order: number;
  note: LessonNote;
  quizId?: string;
  assignmentId?: string;
  resources?: {
    title: string;
    type: 'pdf' | 'code' | 'zip' | 'doc';
    fileSize: string;
    downloadUrl: string;
  }[];
}

export interface CourseModule {
  id: string;
  title: string;
  description: string;
  order: number;
  lessons: Lesson[];
  quiz?: Quiz;
  assignment?: Assignment;
}

export interface QuizQuestion {
  id: string;
  question: string;
  type: 'multiple_choice' | 'true_false' | 'multiple_answer' | 'short_answer';
  options?: string[];
  correctAnswer: string | string[]; // Single string or array for multiple_answer
  explanation: string;
  points: number;
}

export interface Quiz {
  id: string;
  courseId: string;
  moduleId?: string;
  title: string;
  description: string;
  isFinalAssessment?: boolean;
  timeLimitMinutes?: number;
  passingPercentage: number;
  questions: QuizQuestion[];
}

export interface QuizResult {
  id: string;
  quizId: string;
  courseId: string;
  userId: string;
  score: number;
  totalPoints: number;
  percentage: number;
  passed: boolean;
  userAnswers: Record<string, string | string[]>;
  submittedAt: string;
}

export interface Assignment {
  id: string;
  courseId: string;
  moduleId: string;
  title: string;
  description: string;
  instructions: string[];
  starterCode?: string;
  rubric: {
    criteria: string;
    points: number;
  }[];
  dueDateDays?: number;
}

export interface AssignmentSubmission {
  id: string;
  assignmentId: string;
  courseId: string;
  userId: string;
  submittedContent: string;
  submissionDate: string;
  submittedAt?: string;
  repoUrl?: string;
  demoUrl?: string;
  notes?: string;
  status: 'submitted' | 'graded';
  grade?: number;
  feedback?: string;
}

export interface CourseReview {
  id: string;
  userId: string;
  userName: string;
  userAvatar: string;
  rating: number;
  date: string;
  comment: string;
  courseId: string;
}

export interface Course {
  id: string;
  slug: string;
  title: string;
  shortDescription: string;
  description: string;
  category: CourseCategory;
  subCategory: string;
  instructor: {
    id: string;
    name: string;
    title: string;
    avatar: string;
    bio: string;
  };
  thumbnail: string;
  difficulty: DifficultyLevel;
  durationHours: number;
  rating: number;
  reviewCount: number;
  studentCount: number;
  isFeatured?: boolean;
  isPopular?: boolean;
  isPremium?: boolean;
  price?: number;
  learningObjectives: string[];
  requirements: string[];
  youtubePlaylistId?: string; // Connected official curriculum YouTube playlist ID
  youtubePlaylistUrl?: string;
  playlistTitle?: string;
  modules: CourseModule[];
  finalAssessmentQuizId?: string;
  reviews?: CourseReview[];
  certificateAvailable?: boolean;
  createdAt?: string;
  updatedAt: string;
}

export interface UserLessonProgress {
  lessonId: string;
  completed: boolean;
  completedAt?: string;
  lastWatchTimeSeconds?: number;
}

export interface UserCourseProgress {
  courseId: string;
  userId: string;
  completedLessons: string[]; // lesson IDs
  lastAccessedLessonId?: string;
  lastAccessedAt: string;
  quizResults: Record<string, QuizResult>; // quizId -> QuizResult
  assignmentSubmissions: Record<string, AssignmentSubmission>;
  finalAssessmentPassed: boolean;
  certificateId?: string;
  percentage: number;
}

export interface Certificate {
  id: string; // Unique verification code e.g. "FMA-2026-JS-8942"
  verificationCode?: string;
  userId: string;
  studentName: string;
  studentEmail: string;
  courseId: string;
  courseTitle: string;
  instructorName: string;
  instructorTitle: string;
  issueDate: string;
  completionScore: number;
  platformName: string;
  verificationUrl: string;
  certificateTheme?: 'gold' | 'emerald' | 'sapphire';
}

export interface StudentPersonalNote {
  id: string;
  userId: string;
  courseId: string;
  courseTitle: string;
  lessonId?: string;
  lessonTitle?: string;
  title: string;
  content: string;
  tags: string[];
  createdAt: string;
  updatedAt: string;
}

export type StudentNote = StudentPersonalNote;

export interface DownloadableResource {
  id: string;
  title: string;
  description: string;
  category: CourseCategory | 'general' | string;
  type: 'pdf' | 'cheat_sheet' | 'practice_file' | 'code_project' | 'worksheet' | string;
  fileFormat?: string;
  fileSize: string;
  downloadCount: number;
  fileUrl: string;
  isPremiumOnly?: boolean;
  associatedCourseTitle?: string;
  tags: string[];
}

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  coverImage: string;
  category: string;
  author: {
    name: string;
    role: string;
    avatar: string;
  };
  publishedAt: string;
  readTimeMinutes: number;
  tags: string[];
}

export interface FAQItem {
  id: string;
  category: 'general' | 'courses' | 'certificates' | 'payment' | string;
  question: string;
  answer: string;
}

export interface SearchFilters {
  query: string;
  category: 'all' | 'programming' | 'english';
  difficulty: 'all' | DifficultyLevel;
  duration: 'all' | 'short' | 'medium' | 'long';
  rating: number;
  priceType: 'all' | 'free' | 'premium';
  sortBy: 'popular' | 'rating' | 'newest' | 'duration';
}
