import { useState } from 'react';
import { Eye, EyeOff, Languages, ArrowLeft, Mail, Lock } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import styles from './LoginPage.module.css';

const LoginPage = ({ onBackToLanding, switchToSignup }) => {
  const { login } = useAuth();
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);
    
    try {
      await login(formData.email, formData.password);
      // Navigation will be handled by the main component
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleInputChange = (e) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  // Keep all your existing JSX structure, just update the form submission
  return (
    <div className={styles.container}>
      {/* Keep all your existing background and styling */}
      <div className={styles.backgroundOverlay}>
        <div className={styles.bgCircle1}></div>
        <div className={styles.bgCircle2}></div>
        <div className={styles.bgCircle3}></div>
      </div>

      <div className={styles.contentWrapper}>
        <div className={styles.formContainer}>
          {/* Keep your existing floating back button */}
          <div className={styles.floatingBackButton} onClick={onBackToLanding}>
            <div className={styles.floatingButtonInner}>
              <ArrowLeft className={styles.floatingButtonIcon} />
              <span className={styles.floatingButtonText}>Home</span>
            </div>
            <div className={styles.floatingButtonRipple}></div>
          </div>

          <div className={styles.loginCard}>
            <div className={styles.titleSection}>
              <h2 className={styles.title}>Welcome Back</h2>
              <p className={styles.subtitle}>Sign in to continue dubbing your videos</p>
            </div>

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
                disabled={isLoading}
                className={styles.submitButton}
              >
                {isLoading ? 'Signing In...' : 'Sign In'}
              </button>
            </form>

            {/* Keep all your existing divider and signup section */}
            <div className={styles.divider}>
              <div className={styles.dividerLine}></div>
              <div className={styles.dividerText}>
                <span className={styles.dividerLabel}>or</span>
              </div>
              <div className={styles.dividerLine}></div>
            </div>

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

          {/* Keep your existing trust indicators */}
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
