import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  User,
  UserRole,
  Course,
  UserCourseProgress,
  Certificate,
  StudentPersonalNote,
  QuizResult,
  AssignmentSubmission,
  BlogPost,
  DownloadableResource,
  SearchFilters
} from '../types';
import { INITIAL_COURSES } from '../data/coursesData';
import { INITIAL_BLOG_POSTS } from '../data/blogData';
import { INITIAL_RESOURCES } from '../data/resourcesData';
import confetti from 'canvas-confetti';

export type PageView =
  | 'home'
  | 'courses'
  | 'course-details'
  | 'lesson-player'
  | 'notes'
  | 'quizzes'
  | 'assignments'
  | 'certificates'
  | 'verify-certificate'
  | 'student-dashboard'
  | 'my-courses'
  | 'progress'
  | 'wishlist'
  | 'profile'
  | 'login'
  | 'register'
  | 'forgot-password'
  | 'about'
  | 'contact'
  | 'faq'
  | 'pricing'
  | 'blog'
  | 'blog-post'
  | 'resources'
  | 'privacy'
  | 'terms'
  | 'admin-dashboard';

export interface ToastMessage {
  id: string;
  type: 'success' | 'error' | 'info' | 'warning';
  title?: string;
  message: string;
}

const DEFAULT_DEMO_USERS: Record<UserRole, User> = {
  student: {
    id: 'user-student-1',
    name: 'Ahmad Fazal',
    email: 'ahmad.fazal@academy.edu',
    username: 'ahmadfazal',
    role: 'student',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&auto=format&fit=crop&q=80',
    bio: 'Passionate student mastering Modern JavaScript and Spoken English at Fazal e Mula Academy.',
    enrolledCourseIds: ['course-js-mastery', 'course-spoken-english'],
    completedCourseIds: [],
    wishlistCourseIds: ['course-react-full', 'course-python-ai'],
    certificatesEarned: ['FMA-2026-JS-8942'],
    totalLearningMinutes: 490,
    streakDays: 7,
    joinedDate: '2026-06-15'
  },
  instructor: {
    id: 'inst-sarah',
    name: 'Prof. Sarah Jenkins',
    email: 'sarah.jenkins@academy.edu',
    username: 'sarahjenkins',
    role: 'instructor',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=200&auto=format&fit=crop&q=80',
    bio: 'Senior English Language Specialist & TESOL Certified Instructor at Fazal e Mula Academy.',
    enrolledCourseIds: [],
    completedCourseIds: [],
    wishlistCourseIds: [],
    certificatesEarned: [],
    totalLearningMinutes: 0,
    streakDays: 30,
    joinedDate: '2025-01-10'
  },
  admin: {
    id: 'user-admin-fazal',
    name: 'Engr. Fazal e Mula',
    email: 'mulafazale5@gmail.com',
    username: 'fazalemula',
    role: 'admin',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&auto=format&fit=crop&q=80',
    bio: 'Founder & Principal Architect at Fazal e Mula Academy. Passionate about engineering high-quality LMS experiences.',
    enrolledCourseIds: ['course-js-mastery', 'course-react-full', 'course-spoken-english'],
    completedCourseIds: ['course-js-mastery'],
    wishlistCourseIds: [],
    certificatesEarned: ['FMA-2026-JS-8942'],
    totalLearningMinutes: 1250,
    streakDays: 45,
    joinedDate: '2024-09-01'
  }
};

const INITIAL_CERTIFICATES: Certificate[] = [
  {
    id: 'FMA-2026-JS-8942',
    userId: 'user-student-1',
    studentName: 'Ahmad Fazal',
    studentEmail: 'ahmad.fazal@academy.edu',
    courseId: 'course-js-mastery',
    courseTitle: 'Modern JavaScript from Scratch to Advanced',
    instructorName: 'Engr. Fazal e Mula',
    instructorTitle: 'Principal Software Architect',
    issueDate: '2026-08-01',
    completionScore: 96,
    platformName: 'Fazal e Mula Academy',
    verificationUrl: 'https://academy.fazalemula.edu/verify-certificate?id=FMA-2026-JS-8942',
    certificateTheme: 'gold'
  }
];

const INITIAL_PROGRESS: Record<string, UserCourseProgress> = {
  'course-js-mastery': {
    courseId: 'course-js-mastery',
    userId: 'user-student-1',
    completedLessons: ['les-js-1-1', 'les-js-1-2'],
    lastAccessedLessonId: 'les-js-1-3',
    lastAccessedAt: '2026-08-14T10:00:00Z',
    quizResults: {
      'quiz-js-mod-1': {
        id: 'qr-101',
        quizId: 'quiz-js-mod-1',
        courseId: 'course-js-mastery',
        userId: 'user-student-1',
        score: 50,
        totalPoints: 50,
        percentage: 100,
        passed: true,
        userAnswers: {
          'q-js-1': 'const',
          'q-js-2': 'True',
          'q-js-3': ['String', 'Symbol', 'Boolean', 'BigInt'],
          'q-js-4': 'Array.isArray'
        },
        submittedAt: '2026-08-12T14:30:00Z'
      }
    },
    assignmentSubmissions: {},
    finalAssessmentPassed: false,
    percentage: 33
  },
  'course-spoken-english': {
    courseId: 'course-spoken-english',
    userId: 'user-student-1',
    completedLessons: ['les-eng-1-1'],
    lastAccessedLessonId: 'les-eng-1-2',
    lastAccessedAt: '2026-08-13T16:00:00Z',
    quizResults: {},
    assignmentSubmissions: {},
    finalAssessmentPassed: false,
    percentage: 50
  }
};

const INITIAL_STUDENT_NOTES: StudentPersonalNote[] = [
  {
    id: 'sn-1',
    userId: 'user-student-1',
    courseId: 'course-js-mastery',
    courseTitle: 'Modern JavaScript from Scratch to Advanced',
    lessonId: 'les-js-1-1',
    lessonTitle: '1. Welcome to JavaScript & Setting Up DevTools',
    title: 'V8 Engine & Call Stack notes',
    content: 'Remember: JavaScript is single-threaded! Microtasks (Promises) always run before Macrotasks (setTimeout). Practice using `console.table()` for array objects.',
    tags: ['V8', 'Async', 'DevTools'],
    createdAt: '2026-08-12T14:40:00Z',
    updatedAt: '2026-08-12T14:40:00Z'
  },
  {
    id: 'sn-2',
    userId: 'user-student-1',
    courseId: 'course-spoken-english',
    courseTitle: 'Spoken English & Fluency for Global Confidence',
    lessonId: 'les-eng-1-1',
    lessonTitle: '1. The Secret to Natural English Rhythm & Stress',
    title: 'Content words vs Function words',
    content: 'Emphasize nouns, verbs, and adjectives. Reduce function words like "for", "at", "to" using the schwa sound.',
    tags: ['Pronunciation', 'Rhythm', 'Fluency'],
    createdAt: '2026-08-13T16:20:00Z',
    updatedAt: '2026-08-13T16:20:00Z'
  }
];

interface AppContextType {
  currentUser: User | null;
  currentRole: UserRole;
  currentView: PageView;
  courses: Course[];
  userProgress: Record<string, UserCourseProgress>;
  certificates: Certificate[];
  studentNotes: StudentPersonalNote[];
  blogPosts: BlogPost[];
  resources: DownloadableResource[];
  darkMode: boolean;
  toasts: ToastMessage[];
  searchFilters: SearchFilters;
  activeCourseId: string | null;
  activeLessonId: string | null;
  activeQuizId: string | null;
  activeBlogPostId: string | null;
  activeAssignmentId: string | null;
  selectedCertificateToView: Certificate | null;
  authModalOpen: boolean;
  authModalMode: 'login' | 'register' | 'forgot';

  // Navigation
  navigateTo: (view: PageView, params?: { courseId?: string; lessonId?: string; quizId?: string; blogId?: string; assignmentId?: string }) => void;
  openAuthModal: (mode?: 'login' | 'register' | 'forgot') => void;
  closeAuthModal: () => void;

  // Actions
  login: (email: string, role?: UserRole) => boolean;
  register: (name: string, email: string, role?: UserRole) => boolean;
  logout: () => void;
  switchRole: (role: UserRole) => void;
  updateUserProfile: (updates: Partial<User>) => void;
  toggleDarkMode: () => void;
  showToast: (message: string, type?: 'success' | 'error' | 'info' | 'warning', title?: string) => void;
  dismissToast: (id: string) => void;

  // LMS Logic
  enrollInCourse: (courseId: string) => void;
  toggleWishlist: (courseId: string) => void;
  markLessonComplete: (courseId: string, lessonId: string) => void;
  markLessonIncomplete: (courseId: string, lessonId: string) => void;
  submitQuizResult: (quizId: string, courseId: string, userAnswers: Record<string, string | string[]>, score: number, totalPoints: number) => QuizResult;
  submitQuizAttempt: (courseId: string, quizId: string, score: number, totalQuestions: number) => QuizResult;
  submitAssignment: (
    arg1: string,
    arg2: string,
    arg3: string,
    arg4?: string,
    arg5?: string
  ) => void;
  savePersonalNote: (courseId: string, lessonId: string | undefined, title: string, content: string, tags?: string[], noteId?: string) => void;
  deletePersonalNote: (noteId: string) => void;
  verifyCertificateById: (certificateId: string) => Certificate | null;
  viewCertificate: (certificate: Certificate) => void;
  viewCertificateModal: (certificate: Certificate) => void;
  closeCertificateModal: () => void;
  setSearchFilters: React.Dispatch<React.SetStateAction<SearchFilters>>;

  // Admin & Instructor actions
  addCourse: (course: Course) => void;
  updateCourse: (courseId: string, updates: Partial<Course>) => void;
  deleteCourse: (courseId: string) => void;
  issueManualCertificate: (studentName: string, studentEmail: string, courseId: string, courseTitle: string, score?: number) => Certificate;
  revokeCertificate: (certificateId: string) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // State initialization with localStorage fallback
  const [currentRole, setCurrentRole] = useState<UserRole>('student');
  const [currentUser, setCurrentUser] = useState<User | null>(DEFAULT_DEMO_USERS.student);
  const [currentView, setCurrentView] = useState<PageView>('home');
  const [courses, setCourses] = useState<Course[]>(() => {
    const saved = localStorage.getItem('fma_courses');
    return saved ? JSON.parse(saved) : INITIAL_COURSES;
  });
  const [userProgress, setUserProgress] = useState<Record<string, UserCourseProgress>>(() => {
    const saved = localStorage.getItem('fma_progress');
    return saved ? JSON.parse(saved) : INITIAL_PROGRESS;
  });
  const [certificates, setCertificates] = useState<Certificate[]>(() => {
    const saved = localStorage.getItem('fma_certificates');
    return saved ? JSON.parse(saved) : INITIAL_CERTIFICATES;
  });
  const [studentNotes, setStudentNotes] = useState<StudentPersonalNote[]>(() => {
    const saved = localStorage.getItem('fma_student_notes');
    return saved ? JSON.parse(saved) : INITIAL_STUDENT_NOTES;
  });
  const [blogPosts] = useState<BlogPost[]>(INITIAL_BLOG_POSTS);
  const [resources] = useState<DownloadableResource[]>(INITIAL_RESOURCES);
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    return localStorage.getItem('fma_theme') === 'dark';
  });
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  // Navigation targets
  const [activeCourseId, setActiveCourseId] = useState<string | null>('course-js-mastery');
  const [activeLessonId, setActiveLessonId] = useState<string | null>('les-js-1-1');
  const [activeQuizId, setActiveQuizId] = useState<string | null>(null);
  const [activeBlogPostId, setActiveBlogPostId] = useState<string | null>(null);
  const [activeAssignmentId, setActiveAssignmentId] = useState<string | null>(null);
  const [selectedCertificateToView, setSelectedCertificateToView] = useState<Certificate | null>(null);

  // Auth modal
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authModalMode, setAuthModalMode] = useState<'login' | 'register' | 'forgot'>('login');

  // Search & Filter state
  const [searchFilters, setSearchFilters] = useState<SearchFilters>({
    query: '',
    category: 'all',
    difficulty: 'all',
    duration: 'all',
    rating: 0,
    priceType: 'all',
    sortBy: 'popular'
  });

  // Dark mode effect
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('fma_theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('fma_theme', 'light');
    }
  }, [darkMode]);

  // Save changes to localStorage
  useEffect(() => {
    localStorage.setItem('fma_courses', JSON.stringify(courses));
  }, [courses]);

  useEffect(() => {
    localStorage.setItem('fma_progress', JSON.stringify(userProgress));
  }, [userProgress]);

  useEffect(() => {
    localStorage.setItem('fma_certificates', JSON.stringify(certificates));
  }, [certificates]);

  useEffect(() => {
    localStorage.setItem('fma_student_notes', JSON.stringify(studentNotes));
  }, [studentNotes]);

  // Toast System
  const showToast = (message: string, type: 'success' | 'error' | 'info' | 'warning' = 'info', title?: string) => {
    const id = Math.random().toString(36).substring(2, 9);
    setToasts((prev) => [...prev, { id, type, message, title }]);
    setTimeout(() => {
      dismissToast(id);
    }, 4500);
  };

  const dismissToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  const toggleDarkMode = () => {
    setDarkMode((prev) => !prev);
  };

  const navigateTo = (
    view: PageView,
    params?: { courseId?: string; lessonId?: string; quizId?: string; blogId?: string; assignmentId?: string }
  ) => {
    if (params?.courseId) setActiveCourseId(params.courseId);
    if (params?.lessonId) setActiveLessonId(params.lessonId);
    if (params?.quizId) setActiveQuizId(params.quizId);
    if (params?.blogId) setActiveBlogPostId(params.blogId);
    if (params?.assignmentId) setActiveAssignmentId(params.assignmentId);

    // Protected routes check
    if (['student-dashboard', 'my-courses', 'progress', 'wishlist', 'profile'].includes(view) && !currentUser) {
      setAuthModalMode('login');
      setAuthModalOpen(true);
      showToast('Please sign in to access your learning portal', 'info', 'Authentication Required');
      return;
    }

    if (view === 'admin-dashboard' && currentUser?.role !== 'admin' && currentUser?.role !== 'instructor') {
      showToast('Admin dashboard requires instructor or administrator privileges', 'warning', 'Access Restricted');
      return;
    }

    setCurrentView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openAuthModal = (mode: 'login' | 'register' | 'forgot' = 'login') => {
    setAuthModalMode(mode);
    setAuthModalOpen(true);
  };

  const closeAuthModal = () => {
    setAuthModalOpen(false);
  };

  const login = (email: string, role: UserRole = 'student'): boolean => {
    const matchedUser = Object.values(DEFAULT_DEMO_USERS).find((u) => u.email.toLowerCase() === email.toLowerCase()) || {
      id: `user-${Date.now()}`,
      name: email.split('@')[0].replace('.', ' '),
      email,
      username: email.split('@')[0],
      role,
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&auto=format&fit=crop&q=80',
      bio: 'Enthusiastic learner at Fazal e Mula Academy.',
      enrolledCourseIds: ['course-js-mastery'],
      completedCourseIds: [],
      wishlistCourseIds: ['course-spoken-english'],
      certificatesEarned: [],
      totalLearningMinutes: 120,
      streakDays: 3,
      joinedDate: new Date().toISOString().split('T')[0]
    };

    setCurrentUser(matchedUser);
    setCurrentRole(matchedUser.role);
    closeAuthModal();
    showToast(`Welcome back, ${matchedUser.name}!`, 'success', 'Signed In');
    return true;
  };

  const register = (name: string, email: string, role: UserRole = 'student'): boolean => {
    const newUser: User = {
      id: `user-${Date.now()}`,
      name,
      email,
      username: email.split('@')[0],
      role,
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&auto=format&fit=crop&q=80',
      bio: 'New student at Fazal e Mula Academy.',
      enrolledCourseIds: [],
      completedCourseIds: [],
      wishlistCourseIds: [],
      certificatesEarned: [],
      totalLearningMinutes: 0,
      streakDays: 1,
      joinedDate: new Date().toISOString().split('T')[0]
    };

    setCurrentUser(newUser);
    setCurrentRole(role);
    closeAuthModal();
    showToast(`Account created successfully! Welcome to Fazal e Mula Academy.`, 'success', 'Registration Complete');
    return true;
  };

  const logout = () => {
    setCurrentUser(null);
    setCurrentRole('student');
    setCurrentView('home');
    showToast('You have been logged out successfully.', 'info', 'Logged Out');
  };

  const switchRole = (role: UserRole) => {
    setCurrentRole(role);
    setCurrentUser(DEFAULT_DEMO_USERS[role]);
    showToast(`Switched active profile to ${role.toUpperCase()}: ${DEFAULT_DEMO_USERS[role].name}`, 'info', 'Role Switched');
  };

  const updateUserProfile = (updates: Partial<User>) => {
    if (!currentUser) return;
    const updated = { ...currentUser, ...updates };
    setCurrentUser(updated);
    showToast('Your profile information has been saved.', 'success', 'Profile Updated');
  };

  const enrollInCourse = (courseId: string) => {
    if (!currentUser) {
      openAuthModal('login');
      showToast('Please login to enroll in courses', 'info', 'Sign in Required');
      return;
    }

    if (!currentUser.enrolledCourseIds.includes(courseId)) {
      const updatedEnrolled = [...currentUser.enrolledCourseIds, courseId];
      setCurrentUser({ ...currentUser, enrolledCourseIds: updatedEnrolled });

      // Initialize progress if not present
      if (!userProgress[courseId]) {
        const course = courses.find((c) => c.id === courseId);
        const firstLessonId = course?.modules[0]?.lessons[0]?.id;
        setUserProgress((prev) => ({
          ...prev,
          [courseId]: {
            courseId,
            userId: currentUser.id,
            completedLessons: [],
            lastAccessedLessonId: firstLessonId,
            lastAccessedAt: new Date().toISOString(),
            quizResults: {},
            assignmentSubmissions: {},
            finalAssessmentPassed: false,
            percentage: 0
          }
        }));
      }

      showToast('Successfully enrolled! You now have full access to course curriculum.', 'success', 'Enrolled');
    }

    const course = courses.find((c) => c.id === courseId);
    const firstLessonId = course?.modules[0]?.lessons[0]?.id;
    navigateTo('lesson-player', { courseId, lessonId: firstLessonId });
  };

  const toggleWishlist = (courseId: string) => {
    if (!currentUser) {
      openAuthModal('login');
      showToast('Please sign in to save courses to your wishlist', 'info');
      return;
    }

    const isWishlisted = currentUser.wishlistCourseIds.includes(courseId);
    const updatedWishlist = isWishlisted
      ? currentUser.wishlistCourseIds.filter((id) => id !== courseId)
      : [...currentUser.wishlistCourseIds, courseId];

    setCurrentUser({ ...currentUser, wishlistCourseIds: updatedWishlist });
    showToast(
      isWishlisted ? 'Removed course from your wishlist' : 'Saved course to your wishlist!',
      isWishlisted ? 'info' : 'success'
    );
  };

  const calculateCoursePercentage = (course: Course, completedLessonIds: string[]): number => {
    const totalLessons = course.modules.reduce((acc, m) => acc + m.lessons.length, 0);
    if (totalLessons === 0) return 0;
    return Math.min(100, Math.round((completedLessonIds.length / totalLessons) * 100));
  };

  const markLessonComplete = (courseId: string, lessonId: string) => {
    if (!currentUser) return;
    const course = courses.find((c) => c.id === courseId);
    if (!course) return;

    const currentProg = userProgress[courseId] || {
      courseId,
      userId: currentUser.id,
      completedLessons: [],
      lastAccessedLessonId: lessonId,
      lastAccessedAt: new Date().toISOString(),
      quizResults: {},
      assignmentSubmissions: {},
      finalAssessmentPassed: false,
      percentage: 0
    };

    const newCompleted = currentProg.completedLessons.includes(lessonId)
      ? currentProg.completedLessons
      : [...currentProg.completedLessons, lessonId];

    const percentage = calculateCoursePercentage(course, newCompleted);

    setUserProgress((prev) => ({
      ...prev,
      [courseId]: {
        ...currentProg,
        completedLessons: newCompleted,
        lastAccessedLessonId: lessonId,
        lastAccessedAt: new Date().toISOString(),
        percentage
      }
    }));

    showToast('Lesson marked as completed! Progress updated.', 'success', 'Great Job!');

    // Check if course has reached 100% and unlock certificate if final assessment is also passed or not required
    if (percentage === 100 && (currentProg.finalAssessmentPassed || !course.finalAssessmentQuizId)) {
      unlockCertificateForCourse(courseId, currentUser);
    }
  };

  const markLessonIncomplete = (courseId: string, lessonId: string) => {
    if (!currentUser) return;
    const course = courses.find((c) => c.id === courseId);
    if (!course) return;

    const currentProg = userProgress[courseId];
    if (!currentProg) return;

    const newCompleted = currentProg.completedLessons.filter((id) => id !== lessonId);
    const percentage = calculateCoursePercentage(course, newCompleted);

    setUserProgress((prev) => ({
      ...prev,
      [courseId]: {
        ...currentProg,
        completedLessons: newCompleted,
        percentage
      }
    }));

    showToast('Lesson marked as incomplete.', 'info');
  };

  const unlockCertificateForCourse = (courseId: string, user: User, finalScore: number = 95) => {
    const course = courses.find((c) => c.id === courseId);
    if (!course) return;

    // Check if certificate already issued
    const existing = certificates.find((c) => c.userId === user.id && c.courseId === courseId);
    if (existing) {
      setSelectedCertificateToView(existing);
      return;
    }

    const uniqueId = `FMA-${new Date().getFullYear()}-${course.category === 'programming' ? 'DEV' : 'ENG'}-${Math.floor(1000 + Math.random() * 9000)}`;

    const newCertificate: Certificate = {
      id: uniqueId,
      userId: user.id,
      studentName: user.name,
      studentEmail: user.email,
      courseId: course.id,
      courseTitle: course.title,
      instructorName: course.instructor.name,
      instructorTitle: course.instructor.title,
      issueDate: new Date().toISOString().split('T')[0],
      completionScore: finalScore,
      platformName: 'Fazal e Mula Academy',
      verificationUrl: `https://academy.fazalemula.edu/verify-certificate?id=${uniqueId}`,
      certificateTheme: 'gold'
    };

    setCertificates((prev) => [newCertificate, ...prev]);

    // Update user record
    setCurrentUser((prev) => {
      if (!prev) return null;
      return {
        ...prev,
        completedCourseIds: Array.from(new Set([...prev.completedCourseIds, courseId])),
        certificatesEarned: Array.from(new Set([...prev.certificatesEarned, uniqueId]))
      };
    });

    // Trigger celebratory confetti
    try {
      confetti({
        particleCount: 120,
        spread: 80,
        origin: { y: 0.6 }
      });
    } catch {
      // safe fallback
    }

    showToast(`Congratulations! You earned the official Certificate for ${course.title}!`, 'success', 'Certificate Unlocked!');
    setSelectedCertificateToView(newCertificate);
  };

  const submitQuizResult = (
    quizId: string,
    courseId: string,
    userAnswers: Record<string, string | string[]>,
    score: number,
    totalPoints: number
  ): QuizResult => {
    const percentage = Math.round((score / totalPoints) * 100);
    const passed = percentage >= 80;

    const result: QuizResult = {
      id: `qr-${Date.now()}`,
      quizId,
      courseId,
      userId: currentUser?.id || 'guest',
      score,
      totalPoints,
      percentage,
      passed,
      userAnswers,
      submittedAt: new Date().toISOString()
    };

    if (currentUser) {
      const courseProg = userProgress[courseId] || {
        courseId,
        userId: currentUser.id,
        completedLessons: [],
        lastAccessedAt: new Date().toISOString(),
        quizResults: {},
        assignmentSubmissions: {},
        finalAssessmentPassed: false,
        percentage: 0
      };

      const isFinal = courses.find((c) => c.id === courseId)?.finalAssessmentQuizId === quizId;
      const updatedProg: UserCourseProgress = {
        ...courseProg,
        quizResults: {
          ...courseProg.quizResults,
          [quizId]: result
        },
        finalAssessmentPassed: isFinal ? passed : courseProg.finalAssessmentPassed
      };

      setUserProgress((prev) => ({
        ...prev,
        [courseId]: updatedProg
      }));

      if (passed) {
        showToast(`Quiz Passed with ${percentage}%! Outstanding work!`, 'success', 'Quiz Passed');
        if (isFinal) {
          unlockCertificateForCourse(courseId, currentUser, percentage);
        }
      } else {
        showToast(`Quiz completed with score: ${percentage}%. You need 80% to pass. You can retake it anytime.`, 'warning', 'Quiz Result');
      }
    }

    return result;
  };

  const submitQuizAttempt = (
    courseId: string,
    quizId: string,
    score: number,
    totalQuestions: number
  ): QuizResult => {
    return submitQuizResult(quizId, courseId, {}, score, totalQuestions);
  };

  const submitAssignment = (
    arg1: string,
    arg2: string,
    arg3: string,
    arg4?: string,
    arg5?: string
  ) => {
    if (!currentUser) return;

    let courseId = arg1;
    let assignmentId = arg2;
    let repoUrl = arg3 || '';
    let demoUrl = arg4 || '';
    let notes = arg5 || '';
    let content = arg3 || '';

    // Handle (assignmentId, courseId, content) vs (courseId, assignmentId, repoUrl, demoUrl, notes)
    if (arg1.startsWith('asg-') || arg1.startsWith('assignment')) {
      assignmentId = arg1;
      courseId = arg2;
      content = arg3;
      repoUrl = '';
      demoUrl = '';
      notes = arg3;
    }

    const submission: AssignmentSubmission = {
      id: `sub-${Date.now()}`,
      assignmentId,
      courseId,
      userId: currentUser.id,
      submittedContent: content || notes || repoUrl,
      submissionDate: new Date().toISOString(),
      submittedAt: new Date().toISOString(),
      repoUrl,
      demoUrl,
      notes,
      status: 'graded',
      grade: 95,
      feedback: 'Excellent work! Clean implementation matching all instructions and requirements.'
    };

    const currentProg = userProgress[courseId] || {
      courseId,
      userId: currentUser.id,
      completedLessons: [],
      lastAccessedAt: new Date().toISOString(),
      quizResults: {},
      assignmentSubmissions: {},
      finalAssessmentPassed: false,
      percentage: 0
    };

    setUserProgress((prev) => ({
      ...prev,
      [courseId]: {
        ...currentProg,
        assignmentSubmissions: {
          ...currentProg.assignmentSubmissions,
          [assignmentId]: submission
        }
      }
    }));

    showToast('Assignment submitted & reviewed successfully! Grade: 95/100', 'success', 'Assignment Submitted');
  };

  const savePersonalNote = (
    courseId: string,
    lessonId: string | undefined,
    title: string,
    content: string,
    tags: string[] = ['Study'],
    noteId?: string
  ) => {
    if (!currentUser) return;
    const course = courses.find((c) => c.id === courseId);
    let lessonTitle: string | undefined = undefined;
    if (lessonId && course) {
      for (const m of course.modules) {
        const l = m.lessons.find((les) => les.id === lessonId);
        if (l) {
          lessonTitle = l.title;
          break;
        }
      }
    }

    if (noteId) {
      setStudentNotes((prev) =>
        prev.map((n) =>
          n.id === noteId
            ? { ...n, title, content, tags, updatedAt: new Date().toISOString() }
            : n
        )
      );
      showToast('Note updated successfully!', 'success');
    } else {
      const newNote: StudentPersonalNote = {
        id: `sn-${Date.now()}`,
        userId: currentUser.id,
        courseId,
        courseTitle: course?.title || 'General Academy Note',
        lessonId,
        lessonTitle,
        title,
        content,
        tags,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };
      setStudentNotes((prev) => [newNote, ...prev]);
      showToast('Note saved to your personal LMS notebook!', 'success');
    }
  };

  const deletePersonalNote = (noteId: string) => {
    setStudentNotes((prev) => prev.filter((n) => n.id !== noteId));
    showToast('Note deleted.', 'info');
  };

  const verifyCertificateById = (certificateId: string): Certificate | null => {
    const cleanId = certificateId.trim().toUpperCase();
    const found = certificates.find((c) => c.id.toUpperCase() === cleanId);
    return found || null;
  };

  const viewCertificate = (certificate: Certificate) => {
    setSelectedCertificateToView(certificate);
  };

  const closeCertificateModal = () => {
    setSelectedCertificateToView(null);
  };

  // Admin / Instructor Operations
  const addCourse = (newCourse: Course) => {
    setCourses((prev) => [newCourse, ...prev]);
    showToast(`Course "${newCourse.title}" created successfully!`, 'success', 'Course Published');
  };

  const updateCourse = (courseId: string, updates: Partial<Course>) => {
    setCourses((prev) =>
      prev.map((c) => (c.id === courseId ? { ...c, ...updates, updatedAt: new Date().toISOString().split('T')[0] } : c))
    );
    showToast('Course curriculum updated successfully!', 'success');
  };

  const deleteCourse = (courseId: string) => {
    setCourses((prev) => prev.filter((c) => c.id !== courseId));
    showToast('Course removed from platform catalog.', 'info');
  };

  const issueManualCertificate = (
    studentName: string,
    studentEmail: string,
    courseId: string,
    courseTitle: string,
    score: number = 98
  ): Certificate => {
    const uniqueId = `FMA-${new Date().getFullYear()}-CERT-${Math.floor(1000 + Math.random() * 9000)}`;
    const newCert: Certificate = {
      id: uniqueId,
      userId: `user-manual-${Date.now()}`,
      studentName,
      studentEmail,
      courseId,
      courseTitle,
      instructorName: currentUser?.name || 'Engr. Fazal e Mula',
      instructorTitle: currentUser?.role === 'admin' ? 'Principal Software Architect' : 'Senior Instructor',
      issueDate: new Date().toISOString().split('T')[0],
      completionScore: score,
      platformName: 'Fazal e Mula Academy',
      verificationUrl: `https://academy.fazalemula.edu/verify-certificate?id=${uniqueId}`,
      certificateTheme: 'gold'
    };

    setCertificates((prev) => [newCert, ...prev]);
    showToast(`Certificate ${uniqueId} issued for ${studentName}!`, 'success', 'Certificate Issued');
    return newCert;
  };

  const revokeCertificate = (certificateId: string) => {
    setCertificates((prev) => prev.filter((c) => c.id !== certificateId));
    showToast(`Certificate ${certificateId} has been revoked.`, 'warning');
  };

  return (
    <AppContext.Provider
      value={{
        currentUser,
        currentRole,
        currentView,
        courses,
        userProgress,
        certificates,
        studentNotes,
        blogPosts,
        resources,
        darkMode,
        toasts,
        searchFilters,
        activeCourseId,
        activeLessonId,
        activeQuizId,
        activeBlogPostId,
        activeAssignmentId,
        selectedCertificateToView,
        authModalOpen,
        authModalMode,
        navigateTo,
        openAuthModal,
        closeAuthModal,
        login,
        register,
        logout,
        switchRole,
        updateUserProfile,
        toggleDarkMode,
        showToast,
        dismissToast,
        enrollInCourse,
        toggleWishlist,
        markLessonComplete,
        markLessonIncomplete,
        submitQuizResult,
        submitQuizAttempt,
        submitAssignment,
        savePersonalNote,
        deletePersonalNote,
        verifyCertificateById,
        viewCertificate,
        viewCertificateModal: viewCertificate,
        closeCertificateModal,
        setSearchFilters,
        addCourse,
        updateCourse,
        deleteCourse,
        issueManualCertificate,
        revokeCertificate
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = (): AppContextType => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
