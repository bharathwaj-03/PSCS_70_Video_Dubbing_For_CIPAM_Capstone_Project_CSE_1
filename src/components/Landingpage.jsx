/* components/LandingPage.js
import { useState } from 'react';
import { Play, Upload, Languages, Download, ChevronRight, Star, Users, Clock } from 'lucide-react';

const LandingPage = ({ onSignIn }) => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900">
      {/* Header *
      <header className="container mx-auto px-6 py-4">
        <nav className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
              <Languages className="w-6 h-6 text-white" />
            </div>
            <span className="text-2xl font-bold text-white">DubMaster</span>
          </div>
          <button
            onClick={onSignIn}
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-medium transition-colors"
          >
            Sign In
          </button>
        </nav>
      </header>

      {/* Hero Section *
      <main className="container mx-auto px-6 py-20">
        <div className="text-center max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
            Dub Your English Videos into
            <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
              {" "}Indian Languages
            </span>
          </h1>
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
            Transform your English content into Hindi, Tamil, Telugu, Kannada, and more with AI-powered dubbing technology.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
            <button
              onClick={onSignIn}
              className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all transform hover:scale-105 flex items-center justify-center"
            >
              Get Started Free
              <ChevronRight className="w-5 h-5 ml-2" />
            </button>
            <button className="border border-gray-500 text-gray-300 hover:text-white hover:border-gray-400 px-8 py-4 rounded-lg font-semibold text-lg transition-colors">
              Watch Demo
            </button>
          </div>

          {/* Hero Animation/Illustration *
          <div className="relative">
            <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-8 border border-gray-700">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="text-center">
                  <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Upload className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-lg font-semibold text-white mb-2">Upload Video</h3>
                  <p className="text-gray-400">Upload your English video content</p>
                </div>
                <div className="text-center">
                  <div className="w-16 h-16 bg-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Languages className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-lg font-semibold text-white mb-2">Select Language</h3>
                  <p className="text-gray-400">Choose your target regional language</p>
                </div>
                <div className="text-center">
                  <div className="w-16 h-16 bg-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Download className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-lg font-semibold text-white mb-2">Get Dubbed Video</h3>
                  <p className="text-gray-400">Download your professionally dubbed video</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Section *
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-20">
          <div className="text-center">
            <div className="flex items-center justify-center mb-4">
              <Star className="w-8 h-8 text-yellow-500" />
            </div>
            <h3 className="text-3xl font-bold text-white mb-2">10,000+</h3>
            <p className="text-gray-400">Videos Dubbed</p>
          </div>
          <div className="text-center">
            <div className="flex items-center justify-center mb-4">
              <Users className="w-8 h-8 text-blue-500" />
            </div>
            <h3 className="text-3xl font-bold text-white mb-2">5,000+</h3>
            <p className="text-gray-400">Happy Users</p>
          </div>
          <div className="text-center">
            <div className="flex items-center justify-center mb-4">
              <Clock className="w-8 h-8 text-green-500" />
            </div>
            <h3 className="text-3xl font-bold text-white mb-2">Hours</h3>
            <p className="text-gray-400">Average Processing Time</p>
          </div>
        </div>
      </main>
    </div>
  );
};

export default LandingPage;*/



/*
import { Play, Upload, Languages, Download, ChevronRight, Star, Users, Clock, Zap, Globe, Shield } from 'lucide-react';

const LandingPage = ({ onSignIn }) => {
  return (
    <div className="relative w-full min-h-screen bg-gradient-to-br from-gray-900 via-slate-900 to-gray-800 overflow-x-hidden">
      {/* Animated Background (smaller radius for no overlap) *
      <div className="absolute inset-0 pointer-events-none select-none z-0">
        <div className="absolute top-12 left-4 w-64 h-64 bg-emerald-500/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-12 right-4 w-48 h-48 bg-cyan-500/10 rounded-full blur-3xl"></div>
        <div className="absolute top-1/3 left-1/2 transform -translate-x-1/2 w-32 h-32 bg-teal-500/5 rounded-full blur-2xl"></div>
      </div>

      {/* Header *
      <header className="relative z-10 w-full border-b border-white/10 bg-transparent">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-br from-emerald-500 via-teal-500 to-cyan-500 rounded-2xl flex items-center justify-center shadow-lg">
              <Languages className="w-6 h-6 text-white" />
            </div>
            <span className="text-2xl font-bold bg-gradient-to-r from-white via-gray-100 to-gray-200 bg-clip-text text-transparent">
              DubMaster
            </span>
          </div>
          <button
            onClick={onSignIn}
            className="bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white px-4 py-2 rounded-lg font-semibold transition-all duration-200 hover:scale-105 shadow"
          >
            Sign In
          </button>
        </div>
      </header>

      {/* Main Content *
      <main className="relative z-10 flex flex-col items-center w-full">
        {/* Hero Section *
        <section className="w-full pt-12 pb-12 flex flex-col items-center">
          <div className="max-w-3xl w-full text-center px-4">
            {/* Badge *
            <div className="mb-6 inline-flex items-center bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-5 py-2">
              <Zap className="w-5 h-5 text-yellow-400 mr-2" />
              <span className="text-sm font-medium text-white">AI-Powered Dubbing Technology</span>
            </div>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-5 leading-tight">
              Dub Your English Videos into
              <span className="block bg-gradient-to-r from-emerald-400 via-teal-400 to-cyan-400 bg-clip-text text-transparent mt-2">
                Indian Languages
              </span>
            </h1>
            <p className="text-base sm:text-lg md:text-xl text-gray-300 mb-8">
              Transform your English content into Hindi, Tamil, Telugu, Kannada, and more with cutting-edge AI-powered dubbing technology that preserves emotion and context.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={onSignIn}
                className="group bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-600 hover:from-emerald-700 hover:via-teal-700 hover:to-cyan-700 text-white px-8 py-3 rounded-lg font-bold text-lg transition-all duration-200 flex items-center justify-center shadow-xl"
              >
                Get Started Free
                <ChevronRight className="w-6 h-6 ml-2 group-hover:translate-x-1 transition-transform duration-300" />
              </button>
              <button className="border-2 border-white/20 text-white hover:bg-white/10 px-8 py-3 rounded-lg font-bold text-lg transition-all duration-200 flex items-center justify-center backdrop-blur-sm">
                <Play className="w-5 h-5 mr-2" />
                Watch Demo
              </button>
            </div>
          </div>
        </section>

        {/* How It Works Section *
        <section className="w-full py-8 bg-transparent">
          <div className="max-w-6xl mx-auto px-4">
            <h2 className="text-2xl sm:text-3xl font-bold text-white text-center mb-10">How It Works</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {/* Step 1 *
              <div className="flex flex-col items-center bg-white/10 rounded-xl p-6 text-center shadow-lg">
                <div className="relative mb-6">
                  <div className="w-16 h-16 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-2xl flex items-center justify-center mx-auto shadow-lg">
                    <Upload className="w-8 h-8 text-white" />
                  </div>
                  <div className="absolute -top-2 -right-2 w-8 h-8 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full flex items-center justify-center text-white font-bold text-lg shadow">
                    1
                  </div>
                </div>
                <h3 className="text-xl font-bold text-white mb-2">Upload Video</h3>
                <p className="text-gray-300">Upload your English video content securely to our platform</p>
              </div>

              {/* Step 2 *
              <div className="flex flex-col items-center bg-white/10 rounded-xl p-6 text-center shadow-lg">
                <div className="relative mb-6">
                  <div className="w-16 h-16 bg-gradient-to-br from-teal-500 to-teal-600 rounded-2xl flex items-center justify-center mx-auto shadow-lg">
                    <Languages className="w-8 h-8 text-white" />
                  </div>
                  <div className="absolute -top-2 -right-2 w-8 h-8 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full flex items-center justify-center text-white font-bold text-lg shadow">
                    2
                  </div>
                </div>
                <h3 className="text-xl font-bold text-white mb-2">Select Language</h3>
                <p className="text-gray-300">Choose your target regional language from 10+ options</p>
              </div>

              {/* Step 3 *
              <div className="flex flex-col items-center bg-white/10 rounded-xl p-6 text-center shadow-lg">
                <div className="relative mb-6">
                  <div className="w-16 h-16 bg-gradient-to-br from-cyan-500 to-cyan-600 rounded-2xl flex items-center justify-center mx-auto shadow-lg">
                    <Download className="w-8 h-8 text-white" />
                  </div>
                  <div className="absolute -top-2 -right-2 w-8 h-8 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full flex items-center justify-center text-white font-bold text-lg shadow">
                    3
                  </div>
                </div>
                <h3 className="text-xl font-bold text-white mb-2">Get Dubbed Video</h3>
                <p className="text-gray-300">Download your professionally dubbed video in minutes</p>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section *
        <section className="w-full py-8">
          <div className="max-w-6xl mx-auto px-4">
            <h2 className="text-2xl sm:text-3xl font-bold text-white text-center mb-10">Why Choose DubMaster?</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
              {/* Feature 1 *
              <div className="bg-white/10 rounded-xl p-6 text-center shadow-lg hover:bg-white/15 hover:scale-105 transition">
                <div className="w-12 h-12 bg-gradient-to-r from-emerald-500 to-cyan-500 rounded-xl flex items-center justify-center mb-4 mx-auto shadow">
                  <Zap className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-lg font-bold text-white mb-2">Lightning Fast</h3>
                <p className="text-gray-300 text-sm">Process videos in minutes, not hours with our optimized AI algorithms.</p>
              </div>
              {/* Feature 2 *
              <div className="bg-white/10 rounded-xl p-6 text-center shadow-lg hover:bg-white/15 hover:scale-105 transition">
                <div className="w-12 h-12 bg-gradient-to-r from-teal-500 to-blue-500 rounded-xl flex items-center justify-center mb-4 mx-auto shadow">
                  <Globe className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-lg font-bold text-white mb-2">Multi-Language</h3>
                <p className="text-gray-300 text-sm">Support for 10+ Indian languages with native-quality dubbing.</p>
              </div>
              {/* Feature 3 *
              <div className="bg-white/10 rounded-xl p-6 text-center shadow-lg hover:bg-white/15 hover:scale-105 transition">
                <div className="w-12 h-12 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-xl flex items-center justify-center mb-4 mx-auto shadow">
                  <Shield className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-lg font-bold text-white mb-2">Secure & Private</h3>
                <p className="text-gray-300 text-sm">Your content is protected with enterprise-grade security.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Stats Section *
        <section className="w-full py-8">
          <div className="max-w-5xl mx-auto px-4">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
              {/* Stat 1 *
              <div className="text-center bg-white/10 rounded-xl p-6 shadow-lg">
                <div className="flex items-center justify-center mb-4">
                  <div className="w-16 h-16 bg-gradient-to-br from-yellow-500 to-orange-500 rounded-xl flex items-center justify-center shadow">
                    <Star className="w-8 h-8 text-white" />
                  </div>
                </div>
                <h3 className="text-3xl font-bold bg-gradient-to-r from-white to-gray-200 bg-clip-text text-transparent mb-2">10,000+</h3>
                <p className="text-gray-300 font-medium text-sm">Videos Successfully Dubbed</p>
              </div>
              {/* Stat 2 *
              <div className="text-center bg-white/10 rounded-xl p-6 shadow-lg">
                <div className="flex items-center justify-center mb-4">
                  <div className="w-16 h-16 bg-gradient-to-br from-emerald-500 to-teal-500 rounded-xl flex items-center justify-center shadow">
                    <Users className="w-8 h-8 text-white" />
                  </div>
                </div>
                <h3 className="text-3xl font-bold bg-gradient-to-r from-white to-gray-200 bg-clip-text text-transparent mb-2">5,000+</h3>
                <p className="text-gray-300 font-medium text-sm">Happy Content Creators</p>
              </div>
              {/* Stat 3 *
              <div className="text-center bg-white/10 rounded-xl p-6 shadow-lg">
                <div className="flex items-center justify-center mb-4">
                  <div className="w-16 h-16 bg-gradient-to-br from-cyan-500 to-blue-500 rounded-xl flex items-center justify-center shadow">
                    <Clock className="w-8 h-8 text-white" />
                  </div>
                </div>
                <h3 className="text-3xl font-bold bg-gradient-to-r from-white to-gray-200 bg-clip-text text-transparent mb-2">2 Hours</h3>
                <p className="text-gray-300 font-medium text-sm">Average Processing Time</p>
              </div>
            </div>
          </div>
        </section>

        {/* Final CTA Section *
        <section className="w-full py-12">
          <div className="max-w-3xl mx-auto px-4">
            <div className="bg-gradient-to-r from-white/10 to-white/15 backdrop-blur-xl rounded-xl p-8 border border-white/20 shadow-2xl text-center">
              <h2 className="text-2xl sm:text-3xl font-bold text-white mb-3">Ready to Get Started?</h2>
              <p className="text-gray-300 mb-8 text-base sm:text-lg leading-relaxed">
                Join thousands of creators who trust DubMaster for their video dubbing needs.
              </p>
              <button
                onClick={onSignIn}
                className="bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-600 hover:from-emerald-700 hover:via-teal-700 hover:to-cyan-700 text-white px-10 py-4 rounded-lg font-bold text-lg transition-all duration-300 shadow-xl hover:shadow-emerald-500/30"
              >
                Start Dubbing Now
              </button>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

export default LandingPage;*/
import { Play, Upload, Languages, Download, ChevronRight, Star, Users, Clock, Zap, Globe, Shield } from 'lucide-react';
import styles from './Landingpage.module.css';

const LandingPage = ({ onSignIn }) => {
  return (
    <div className={styles.container}>
      {/* Animated Background */}
      <div className={styles.backgroundOverlay}>
        <div className={styles.bgCircle1}></div>
        <div className={styles.bgCircle2}></div>
        <div className={styles.bgCircle3}></div>
      </div>

      {/* Header */}
      <header className={styles.header}>
        <div className={styles.headerContent}>
          <div className={styles.logoSection}>
            <div className={styles.logoIcon}>
              <Languages className={styles.logoIconSvg} />
            </div>
            <span className={styles.logoText}>
              DubMaster
            </span>
          </div>
          <button
            onClick={onSignIn}
            className={styles.signInButton}
          >
            Sign In
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className={styles.mainContent}>
        {/* Hero Section */}
        <section className={styles.heroSection}>
          <div className={styles.heroContainer}>
            {/* Badge */}
            <div className={styles.badge}>
              <Zap className={styles.badgeIcon} />
              <span className={styles.badgeText}>AI-Powered Dubbing Technology</span>
            </div>
            <h1 className={styles.heroTitle}>
              Dub Your English Videos into
              <span className={styles.heroTitleHighlight}>
                Indian Languages
              </span>
            </h1>
            <p className={styles.heroDescription}>
              Transform your English content into Hindi, Tamil, Telugu, Kannada, and more with cutting-edge AI-powered dubbing technology that preserves emotion and context.
            </p>
            <div className={styles.heroButtons}>
              <button
                onClick={onSignIn}
                className={`${styles.primaryButton} ${styles.primaryButtonGroup}`}
              >
                Get Started Free
                <ChevronRight className={styles.primaryButtonIcon} />
              </button>
              <button className={styles.secondaryButton}>
                <Play className={styles.secondaryButtonIcon} />
                Watch Demo
              </button>
            </div>
          </div>
        </section>

        {/* How It Works Section */}
        <section className={styles.howItWorksSection}>
          <div className={styles.howItWorksContainer}>
            <h2 className={styles.sectionTitle}>How It Works</h2>
            <div className={styles.stepsGrid}>
              {/* Step 1 */}
              <div className={styles.stepCard}>
                <div className={styles.stepIconContainer}>
                  <div className={`${styles.stepIcon} ${styles.stepIcon1}`}>
                    <Upload className={styles.stepIconSvg} />
                  </div>
                  <div className={styles.stepNumber}>
                    1
                  </div>
                </div>
                <h3 className={styles.stepTitle}>Upload Video</h3>
                <p className={styles.stepDescription}>Upload your English video content securely to our platform</p>
              </div>

              {/* Step 2 */}
              <div className={styles.stepCard}>
                <div className={styles.stepIconContainer}>
                  <div className={`${styles.stepIcon} ${styles.stepIcon2}`}>
                    <Languages className={styles.stepIconSvg} />
                  </div>
                  <div className={styles.stepNumber}>
                    2
                  </div>
                </div>
                <h3 className={styles.stepTitle}>Select Language</h3>
                <p className={styles.stepDescription}>Choose your target regional language from 10+ options</p>
              </div>

              {/* Step 3 */}
              <div className={styles.stepCard}>
                <div className={styles.stepIconContainer}>
                  <div className={`${styles.stepIcon} ${styles.stepIcon3}`}>
                    <Download className={styles.stepIconSvg} />
                  </div>
                  <div className={styles.stepNumber}>
                    3
                  </div>
                </div>
                <h3 className={styles.stepTitle}>Get Dubbed Video</h3>
                <p className={styles.stepDescription}>Download your professionally dubbed video in minutes</p>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className={styles.featuresSection}>
          <div className={styles.featuresContainer}>
            <h2 className={styles.sectionTitle}>Why Choose DubMaster?</h2>
            <div className={styles.featuresGrid}>
              {/* Feature 1 */}
              <div className={styles.featureCard}>
                <div className={`${styles.featureIcon} ${styles.featureIcon1}`}>
                  <Zap className={styles.featureIconSvg} />
                </div>
                <h3 className={styles.featureTitle}>Lightning Fast</h3>
                <p className={styles.featureDescription}>Process videos in minutes, not hours with our optimized AI algorithms.</p>
              </div>
              {/* Feature 2 */}
              <div className={styles.featureCard}>
                <div className={`${styles.featureIcon} ${styles.featureIcon2}`}>
                  <Globe className={styles.featureIconSvg} />
                </div>
                <h3 className={styles.featureTitle}>Multi-Language</h3>
                <p className={styles.featureDescription}>Support for 10+ Indian languages with native-quality dubbing.</p>
              </div>
              {/* Feature 3 */}
              <div className={styles.featureCard}>
                <div className={`${styles.featureIcon} ${styles.featureIcon3}`}>
                  <Shield className={styles.featureIconSvg} />
                </div>
                <h3 className={styles.featureTitle}>Secure & Private</h3>
                <p className={styles.featureDescription}>Your content is protected with enterprise-grade security.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className={styles.statsSection}>
          <div className={styles.statsContainer}>
            <div className={styles.statsGrid}>
              {/* Stat 1 */}
              <div className={styles.statCard}>
                <div className={styles.statIconContainer}>
                  <div className={`${styles.statIcon} ${styles.statIcon1}`}>
                    <Star className={styles.statIconSvg} />
                  </div>
                </div>
                <h3 className={styles.statNumber}>10,000+</h3>
                <p className={styles.statLabel}>Videos Successfully Dubbed</p>
              </div>
              {/* Stat 2 */}
              <div className={styles.statCard}>
                <div className={styles.statIconContainer}>
                  <div className={`${styles.statIcon} ${styles.statIcon2}`}>
                    <Users className={styles.statIconSvg} />
                  </div>
                </div>
                <h3 className={styles.statNumber}>5,000+</h3>
                <p className={styles.statLabel}>Happy Content Creators</p>
              </div>
              {/* Stat 3 */}
              <div className={styles.statCard}>
                <div className={styles.statIconContainer}>
                  <div className={`${styles.statIcon} ${styles.statIcon3}`}>
                    <Clock className={styles.statIconSvg} />
                  </div>
                </div>
                <h3 className={styles.statNumber}>2 Hours</h3>
                <p className={styles.statLabel}>Average Processing Time</p>
              </div>
            </div>
          </div>
        </section>

        {/* Final CTA Section */}
        <section className={styles.ctaSection}>
          <div className={styles.ctaContainer}>
            <div className={styles.ctaCard}>
              <h2 className={styles.ctaTitle}>Ready to Get Started?</h2>
              <p className={styles.ctaDescription}>
                Join thousands of creators who trust DubMaster for their video dubbing needs.
              </p>
              <button
                onClick={onSignIn}
                className={styles.ctaButton}
              >
                Start Dubbing Now
              </button>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

export default LandingPage;