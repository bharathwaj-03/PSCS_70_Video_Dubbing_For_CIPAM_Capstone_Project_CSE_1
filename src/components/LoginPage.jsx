import { use, useState } from 'react';
import { Eye, EyeOff, Languages, ArrowLeft, Mail, Lock, Shield, Zap, Clock, AlertCircle } from 'lucide-react';
import styles from './LoginPage.module.css';
import { useRouter } from 'next/navigation';

const API_BASE_URL = 'http://localhost:5000/api';

const LoginPage = ({ onLogin, onBackToLanding, switchToSignup }) => {
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [showForgotPassword, setShowForgotPassword] = useState(false);
  const [forgotEmail, setForgotEmail] = useState('');
  const [forgotMessage, setForgotMessage] = useState('');
  const [forgotLoading, setForgotLoading] = useState(false);
  const router=useRouter();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const response = await fetch(`${API_BASE_URL}/auth/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email: formData.email,
          password: formData.password
        })
      });

      const result = await response.json();


      if (result.success) {
        // Store token in localStorage
        localStorage.setItem('token', result.token);
        localStorage.setItem('user', JSON.stringify(result.user));
        
   router.push("/dashboard");
        
        // Call onLogin with user data
        onLogin(result.user);
      } else {
        setError(result.message || 'Login failed');
      }
    } catch (err) {
      console.error('Login error:', err);
      setError('Network error. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleForgotPassword = async () => {
    if (!forgotEmail) {
      setForgotMessage('Please enter your email address');
      return;
    }

    setForgotLoading(true);
    setForgotMessage('');

    try {
      const response = await fetch(`${API_BASE_URL}/auth/forgot-password`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email: forgotEmail })
      });

      const result = await response.json();

      if (result.success) {
        setForgotMessage('Password reset instructions have been sent to your email.');
        // In development, show the reset link
        if (result.resetUrl) {
          console.log('Reset URL:', result.resetUrl);
        }
        setTimeout(() => {
          setShowForgotPassword(false);
          setForgotEmail('');
          setForgotMessage('');
        }, 3000);
      } else {
        setForgotMessage(result.message || 'Failed to send reset email');
      }
    } catch (err) {
      console.error('Forgot password error:', err);
      setForgotMessage('Network error. Please try again.');
    } finally {
      setForgotLoading(false);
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
            {!showForgotPassword ? (
              <>
                <div className={styles.titleSection}>
                  <h2 className={styles.title}>Welcome Back</h2>
                  <p className={styles.subtitle}>Sign in to continue dubbing your videos</p>
                </div>

                <div className={styles.form}>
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
                        disabled={loading}
                      />
                    </div>
                  </div>

                  {/* Password Field */}
                  <div className={styles.fieldContainer}>
                    <div className={styles.passwordLabelRow}>
                      <label className={styles.fieldLabel}>Password</label>
                      <button
                        type="button"
                        onClick={() => setShowForgotPassword(true)}
                        className={styles.forgotPasswordLink}
                        disabled={loading}
                      >
                        Forgot Password?
                      </button>
                    </div>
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
                        disabled={loading}
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className={styles.passwordToggle}
                        disabled={loading}
                      >
                        {showPassword ? <EyeOff className={styles.eyeIcon} /> : <Eye className={styles.eyeIcon} />}
                      </button>
                    </div>
                  </div>

                  {/* Error Message */}
                  {error && (
                    <div className={styles.errorContainer}>
                      <AlertCircle className={styles.errorIcon} />
                      <p className={styles.errorText}>{error}</p>
                    </div>
                  )}

                  {/* Submit Button */}
                  <button
                    onClick={handleSubmit}
                    className={styles.submitButton}
                    disabled={loading}
                  >
                    {loading ? 'Signing In...' : 'Sign In'}
                  </button>
                </div>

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
                    disabled={loading}
                  >
                    Create New Account
                  </button>
                </div>
              </>
            ) : (
              <>
                {/* Forgot Password View */}
                <div className={styles.titleSection}>
                  <h2 className={styles.title}>Reset Password</h2>
                  <p className={styles.subtitle}>Enter your email to receive reset instructions</p>
                </div>

                <div className={styles.form}>
                  <div className={styles.fieldContainer}>
                    <label className={styles.fieldLabel}>Email Address</label>
                    <div className={`${styles.inputGroup} ${styles.inputGroupFocus}`}>
                      <Mail className={styles.inputIcon} />
                      <input
                        type="email"
                        value={forgotEmail}
                        onChange={(e) => setForgotEmail(e.target.value)}
                        className={styles.input}
                        placeholder="Enter your email address"
                        required
                        disabled={forgotLoading}
                      />
                    </div>
                  </div>

                  {/* Message */}
                  {forgotMessage && (
                    <div className={forgotMessage.includes('sent') ? styles.successContainer : styles.errorContainer}>
                      <p className={forgotMessage.includes('sent') ? styles.successText : styles.errorText}>
                        {forgotMessage}
                      </p>
                    </div>
                  )}

                  {/* Submit Button */}
                  <button
                    onClick={handleForgotPassword}
                    className={styles.submitButton}
                    disabled={forgotLoading}
                  >
                    {forgotLoading ? 'Sending...' : 'Send Reset Link'}
                  </button>

                  {/* Back to Login */}
                  <button
                    onClick={() => {
                      setShowForgotPassword(false);
                      setForgotEmail('');
                      setForgotMessage('');
                    }}
                    className={styles.backToLoginButton}
                    disabled={forgotLoading}
                  >
                    Back to Login
                  </button>
                </div>
              </>
            )}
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