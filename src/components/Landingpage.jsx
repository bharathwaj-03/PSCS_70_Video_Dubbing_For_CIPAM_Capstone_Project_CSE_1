/* components/LandingPage.jsx */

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
