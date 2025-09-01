
import { useState } from 'react';
import { Eye, EyeOff, Languages, ArrowLeft, Mail, Lock, Shield, Zap, Clock } from 'lucide-react';
import styles from './LoginPage.module.css';

const LoginPage = ({ onLogin, onBackToLanding, switchToSignup }) => {
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [error, setError] = useState('');

  // Demo credentials
  const demoCredentials = {
    email: 'demo@dubmaster.com',
    password: 'demo123'
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    
    if (formData.email === demoCredentials.email && formData.password === demoCredentials.password) {
      onLogin({
        name: 'Demo User',
        email: formData.email,
        avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face'
      });
    } else {
      setError('Invalid credentials. Use demo@dubmaster.com / demo123');
    }
  };

  const handleInputChange = (e) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  return (
    <div className={styles.container}>
      {/* Animated Background Elements */}
      <div className={styles.backgroundOverlay}>
        <div className={styles.bgCircle1}></div>
        <div className={styles.bgCircle2}></div>
        <div className={styles.bgCircle3}></div>
      </div>

      <div className={styles.contentWrapper}>
        <div className={styles.formContainer}>
          {/* Floating Back to Home Button */}
          <div className={styles.floatingBackButton} onClick={onBackToLanding}>
            <div className={styles.floatingButtonInner}>
              <ArrowLeft className={styles.floatingButtonIcon} />
              <span className={styles.floatingButtonText}>Home</span>
            </div>
            <div className={styles.floatingButtonRipple}></div>
          </div>

          {/* Login Card */}
          <div className={styles.loginCard}>
            {/* Logo *
            <div className={styles.logoContainer}>
              <div className={styles.logoIcon}>
                <Languages className={styles.logoIconSvg} />
              </div>
              <span className={styles.logoText}>
                DubMaster
              </span>
            </div>*/}

            <div className={styles.titleSection}>
              <h2 className={styles.title}>Welcome Back</h2>
              <p className={styles.subtitle}>Sign in to continue dubbing your videos</p>
            </div>

            {/* Demo Credentials Info *
            <div className={styles.demoCredentials}>
              <div className={styles.demoHeader}>
                <div className={styles.demoPulse}></div>
                <p className={styles.demoTitle}>Demo Credentials</p>
              </div>
              <div className={styles.demoContent}>
                <p className={styles.demoEmail}>📧 demo@dubmaster.com</p>
                <p className={styles.demoPassword}>🔑 demo123</p>
              </div>
            </div>*/}

            <form onSubmit={handleSubmit} className={styles.form}>
              {/* Email Field */}
              <div className={styles.fieldContainer}>
                <label className={styles.fieldLabel}>Email Address</label>
                <div className={`${styles.inputGroup} ${styles.inputGroupFocus}`}>
                  <Mail className={styles.inputIcon} />
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className={styles.input}
                    placeholder="Enter your email address"
                    required
                  />
                </div>
              </div>

              {/* Password Field */}
              <div className={styles.fieldContainer}>
                <label className={styles.fieldLabel}>Password</label>
                <div className={`${styles.inputGroup} ${styles.inputGroupFocus}`}>
                  <Lock className={styles.inputIcon} />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    name="password"
                    value={formData.password}
                    onChange={handleInputChange}
                    className={styles.inputWithButton}
                    placeholder="Enter your password"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className={styles.passwordToggle}
                  >
                    {showPassword ? <EyeOff className={styles.eyeIcon} /> : <Eye className={styles.eyeIcon} />}
                  </button>
                </div>
              </div>

              {/* Error Message */}
              {error && (
                <div className={styles.errorContainer}>
                  <p className={styles.errorText}>{error}</p>
                </div>
              )}

              {/* Submit Button */}
              <button
                type="submit"
                className={styles.submitButton}
              >
                Sign In
              </button>
            </form>

            {/* Divider */}
            <div className={styles.divider}>
              <div className={styles.dividerLine}></div>
              <div className={styles.dividerText}>
                <span className={styles.dividerLabel}>or</span>
              </div>
              <div className={styles.dividerLine}></div>
            </div>

            {/* Sign Up Link */}
            <div className={styles.signupSection}>
              <p className={styles.signupText}>Don't have an account?</p>
              <button
                onClick={switchToSignup}
                className={styles.signupButton}
              >
                Create New Account
              </button>
            </div>
          </div>

          {/* Trust Indicators */}
          <div className={styles.trustIndicators}>
            <div className={styles.trustGrid}>
              <div className={styles.trustItem}>
                <div className={styles.trustPulse1}></div>
                Secure Login
              </div>
              <div className={styles.trustItem}>
                <div className={styles.trustPulse2}></div>
                AI-Powered
              </div>
              <div className={styles.trustItem}>
                <div className={styles.trustPulse3}></div>
                Fast Processing
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;