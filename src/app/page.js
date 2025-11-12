
'use client';
import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import LandingPage from '../components/Landingpage';
import LoginPage from '../components/LoginPage';
import SignupPage from '../components/SignupPage';
import Sidebar from '../components/Sidebar';
import TopNavbar from '../components/TopNavBar';
import Dashboard from '../components/DashboardLayout';
import DubbingEngine from '../components/DubbingEngine';
import VideoLibrary from '../components/VideoLibrary';
import Settings from '../components/Settings';

export default function Home() {
  const { user, loading } = useAuth();
  const [currentPage, setCurrentPage] = useState('landing');
  const [activeTab, setActiveTab] = useState('dashboard');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  // Show loading spinner while checking authentication
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-900">
        <div className="text-white">Loading...</div>
      </div>
    );
  }

  // If user is authenticated, show dashboard
  if (user) {
    const handleLogout = () => {
      setCurrentPage('landing');
      setActiveTab('dashboard');
    };

    const renderContent = () => {
      switch (activeTab) {
        case 'dashboard':
          return <Dashboard />;
        case 'dubbing':
          return <DubbingEngine />;
        case 'library':
          return <VideoLibrary />;
        case 'settings':
          return <Settings user={user} />;
        default:
          return <Dashboard />;
      }
    };

    // Dashboard Layout for authenticated users
    return (
      <div className="min-h-screen bg-slate-900 overflow-hidden">
        {/* Fixed Sidebar */}
        <div className="fixed left-0 top-0 z-40 h-screen">
          <Sidebar
            activeTab={activeTab}
            setActiveTab={setActiveTab}
            onLogout={handleLogout}
            user={user}
            isCollapsed={sidebarCollapsed}
            setIsCollapsed={setSidebarCollapsed}
          />
        </div>
        
        {/* Main Content Area */}
        <div 
          className="flex flex-col transition-all duration-300 ease-in-out"
          style={{
            marginLeft: sidebarCollapsed ? '4rem' : '15rem'
          }}
        >
          {/* Fixed Top Navbar */}
          <div className="fixed top-0 right-0 z-30 transition-all duration-300 ease-in-out"
               style={{
                 left: sidebarCollapsed ? '4rem' : '15rem'
               }}>
            <TopNavbar user={user} onLogout={handleLogout} />
          </div>
          
          {/* Scrollable Main Content */}
          <main 
            className="flex-1 overflow-y-auto bg-slate-900"
            style={{
              marginTop: '4rem',
              height: 'calc(100vh - 4rem)',
              paddingTop: '1rem'
            }}
          >
            <div className="p-4">
              {renderContent()}
            </div>
          </main>
        </div>
      </div>
    );
  }

  // Show appropriate page based on current state
  if (currentPage === 'landing') {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <LandingPage onSignIn={() => setCurrentPage('login')} />
      </div>
    );
  }

  if (currentPage === 'login') {
    return (
      <LoginPage
        onBackToLanding={() => setCurrentPage('landing')}
        switchToSignup={() => setCurrentPage('signup')}
      />
    );
  }

  if (currentPage === 'signup') {
    return (
      <SignupPage
        onBackToLanding={() => setCurrentPage('landing')}
        switchToLogin={() => setCurrentPage('login')}
      />
    );
  }

  return null;
}
