import React, { useEffect } from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { AuthModal } from './components/AuthModal';
import { CertificateModal } from './components/CertificateModal';
import { ToastContainer } from './components/ToastContainer';

// Page Views
import { HomeView } from './views/HomeView';
import { CoursesView } from './views/CoursesView';
import { CourseDetailView } from './views/CourseDetailView';
import { LessonPlayerView } from './views/LessonPlayerView';
import { QuizView } from './views/QuizView';
import { AssignmentView } from './views/AssignmentView';
import { CertificatesView } from './views/CertificatesView';
import { CertificateVerificationView } from './views/CertificateVerificationView';
import { StudentDashboardView } from './views/StudentDashboardView';
import { MyCoursesView } from './views/MyCoursesView';
import { ProgressView } from './views/ProgressView';
import { NotesView } from './views/NotesView';
import { ResourcesView } from './views/ResourcesView';
import { BlogView } from './views/BlogView';
import { BlogPostDetailView } from './views/BlogPostDetailView';
import { PricingView } from './views/PricingView';
import { AboutView } from './views/AboutView';
import { ContactView } from './views/ContactView';
import { FAQView } from './views/FAQView';
import { ProfileView } from './views/ProfileView';
import { AdminDashboardView } from './views/AdminDashboardView';
import { PrivacyPolicyView, TermsView } from './views/LegalViews';

const MainContent: React.FC = () => {
  const { currentView } = useApp();

  // Scroll to top on view changes
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentView]);

  const renderView = () => {
    switch (currentView) {
      case 'home':
        return <HomeView />;
      case 'courses':
        return <CoursesView />;
      case 'course-details':
        return <CourseDetailView />;
      case 'lesson-player':
        return <LessonPlayerView />;
      case 'quizzes':
        return <QuizView />;
      case 'assignments':
        return <AssignmentView />;
      case 'certificates':
        return <CertificatesView />;
      case 'verify-certificate':
        return <CertificateVerificationView />;
      case 'student-dashboard':
        return <StudentDashboardView />;
      case 'my-courses':
        return <MyCoursesView />;
      case 'progress':
        return <ProgressView />;
      case 'notes':
        return <NotesView />;
      case 'resources':
        return <ResourcesView />;
      case 'blog':
        return <BlogView />;
      case 'blog-post':
        return <BlogPostDetailView />;
      case 'pricing':
        return <PricingView />;
      case 'about':
        return <AboutView />;
      case 'contact':
        return <ContactView />;
      case 'faq':
        return <FAQView />;
      case 'profile':
        return <ProfileView />;
      case 'wishlist':
        return <MyCoursesView />;
      case 'admin-dashboard':
        return <AdminDashboardView />;
      case 'privacy':
        return <PrivacyPolicyView />;
      case 'terms':
        return <TermsView />;
      default:
        return <HomeView />;
    }
  };

  const isClassroomPlayer = currentView === 'lesson-player';

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors duration-200">
      <Navbar />
      <main className="flex-1">
        {renderView()}
      </main>
      {!isClassroomPlayer && <Footer />}
      <AuthModal />
      <CertificateModal />
      <ToastContainer />
    </div>
  );
};

export default function App() {
  return (
    <AppProvider>
      <MainContent />
    </AppProvider>
  );
}
