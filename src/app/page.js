'use client';

import { useState } from 'react';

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
  const [currentPage, setCurrentPage] = useState('landing'); // landing | login | signup | dashboard
  const [user, setUser] = useState(null);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  // -------------------------
  // AUTH HANDLERS
  // -------------------------
  const handleLogin = (userData) => {
    setUser(userData);
    setCurrentPage('dashboard');
  };

  const handleSignup = (userData) => {
    setUser(userData);
    setCurrentPage('dashboard');
  };

  const handleLogout = () => {
    setUser(null);
    setCurrentPage('login');
    setActiveTab('dashboard');
    console.log("currentPage after logout: ", currentPage);
  };

  // -------------------------
  // PAGE SWITCH
  // -------------------------
  const handleGoToLogin = () => setCurrentPage('login');
  const handleGoToSignup = () => setCurrentPage('signup');
  const handleGoToLanding = () => setCurrentPage('landing');

  // -------------------------
  // DASH CONTENT RENDER
  // -------------------------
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

  // -------------------------
  // PAGE RENDERING LOGIC
  // -------------------------

  if (currentPage === 'landing') {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <LandingPage onSignIn={handleGoToLogin} />
      </div>
    );
  }

  if (currentPage === 'login') {
    return (
      <LoginPage
        onLogin={handleLogin}
        onBackToLanding={handleGoToLanding}
        switchToSignup={handleGoToSignup}
      />
    );
  }

  if (currentPage === 'signup') {
    return (
      <SignupPage
        onSignup={handleSignup}
        onBackToLanding={handleGoToLanding}
        switchToLogin={handleGoToLogin}
      />
    );
  }

  // -------------------------
  // PROTECTED DASHBOARD ROUTE
  // -------------------------
  if (currentPage === 'dashboard' && user) {
    return (
      <div className="min-h-screen bg-slate-900 overflow-hidden">
        {/* Sidebar */}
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

        {/* Main Layout */}
        <div
          className="flex flex-col transition-all duration-300 ease-in-out"
          style={{ marginLeft: sidebarCollapsed ? '4rem' : '15rem' }}
        >
          {/* Top Navbar */}
          <div
            className="fixed top-0 right-0 z-30 transition-all duration-300 ease-in-out"
            style={{ left: sidebarCollapsed ? '4rem' : '15rem' }}
          >
            <TopNavbar user={user} onLogout={handleLogout} />
          </div>

          {/* Content Area */}
          <main
            className="flex-1 overflow-y-auto bg-slate-900"
            style={{
              marginTop: '4rem',
              height: 'calc(100vh - 4rem)',
              paddingTop: '1rem',
            }}
          >
            <div className="p-4">{renderContent()}</div>
          </main>
        </div>
      </div>
    );
  }

  // If dashboard is accessed without user, redirect to login
  return <LoginPage onLogin={handleLogin} switchToSignup={handleGoToSignup} />;
}
