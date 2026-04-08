import React, { useState, useEffect } from 'react';
import axios from 'axios';
import AuthProvider from './components/AuthProvider';
import LanguageProvider from './components/LanguageProvider';
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import ChatBot from './components/ChatBot';
import HomePage from './components/pages/HomePage';
import SearchPage from './components/pages/SearchPage';
import LoginPage from './components/pages/LoginPage';
import RegisterPage from './components/pages/RegisterPage';
import CourseDetailPage from './components/pages/CourseDetailPage';
import BookingPage from './components/pages/BookingPage';
import TeacherDashboard from './components/pages/TeacherDashboard';
import StudentDashboard from './components/pages/StudentDashboard';
import AdminDashboard from './components/pages/AdminDashboard';
import CreateCoursePage from './components/pages/CreateCoursePage';
import ProfilePage from './components/pages/ProfilePage';
import MessagesPage from './components/pages/MessagesPage';
import NotificationsPage from './components/pages/NotificationsPage';
import ReviewsPage from './components/pages/ReviewsPage';
import AboutPage from './components/pages/AboutPage';
import FAQPage from './components/pages/FAQPage';
import ContactPage from './components/pages/ContactPage';
import CGUPage from './components/pages/CGUPage';
import PrivacyPage from './components/pages/PrivacyPage';

function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [selectedCourseId, setSelectedCourseId] = useState<string | null>(null);
  const [users, setUsers] = useState<any[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  // Récupère les utilisateurs au montage du composant
  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const response = await axios.get('http://localhost:5000/api/users');
        setUsers(response.data);
      } catch (err) {
        setError('Erreur lors du chargement des utilisateurs');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchUsers();
  }, []);

  const navigate = (page: string, courseId?: string) => {
    setCurrentPage(page);
    if (courseId) {
      setSelectedCourseId(courseId);
    }
    window.scrollTo(0, 0);
  };

  const renderPage = () => {
    const pageProps = { onNavigate: navigate, users, loading, error }; // Passe les données aux pages

    switch (currentPage) {
      case 'home':
        return <HomePage {...pageProps} />;
      case 'search':
        return <SearchPage {...pageProps} />;
      case 'login':
        return <LoginPage onNavigate={navigate} />;
      case 'register':
        return <RegisterPage onNavigate={navigate} />;
      case 'course-detail':
        return <CourseDetailPage onNavigate={navigate} courseId={selectedCourseId} />;
      case 'booking':
        return <BookingPage onNavigate={navigate} courseId={selectedCourseId} />;
      case 'teacher-dashboard':
        return <TeacherDashboard {...pageProps} />;
      case 'student-dashboard':
        return <StudentDashboard {...pageProps} />;
      case 'titcha':
        return <AdminDashboard {...pageProps} />;
      case 'create-course':
        return <CreateCoursePage onNavigate={navigate} />;
      case 'profile':
        return <ProfilePage onNavigate={navigate} />;
      case 'messages':
        return <MessagesPage onNavigate={navigate} />;
      case 'notifications':
        return <NotificationsPage onNavigate={navigate} />;
      case 'reviews':
        return <ReviewsPage onNavigate={navigate} />;
      case 'about':
        return <AboutPage onNavigate={navigate} />;
      case 'faq':
        return <FAQPage onNavigate={navigate} />;
      case 'contact':
        return <ContactPage onNavigate={navigate} />;
      case 'cgu':
        return <CGUPage onNavigate={navigate} />;
      case 'privacy':
        return <PrivacyPage onNavigate={navigate} />;
      default:
        return <HomePage {...pageProps} />;
    }
  };

  const showHeaderFooter = !['login', 'register'].includes(currentPage);

  return (
    <LanguageProvider>
      <AuthProvider>
        <div className="min-h-screen bg-white">
          {showHeaderFooter && <Header onNavigate={navigate} currentPage={currentPage} />}
          <main>
            {renderPage()}
          </main>
          {showHeaderFooter && <Footer onNavigate={navigate} />}
          <ChatBot />
        </div>
      </AuthProvider>
    </LanguageProvider>
  );
}

export default App;