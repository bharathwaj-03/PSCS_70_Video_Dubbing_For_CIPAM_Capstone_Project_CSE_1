import { useState } from 'react';
import { Eye, EyeOff, Languages, ArrowLeft, Mail, Lock, User, Check, Zap, Globe, Shield, Router } from 'lucide-react';
import styles from './SignupPage.module.css';
import { useRouter } from 'next/navigation';

const API_BASE_URL = 'http://localhost:5000/api';

const SignupPage = ({ onSignup, onBackToLanding, switchToLogin }) => {
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    
    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match');
      return;
    }
    
    if (formData.password.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }

    setLoading(true);

    try {
      const response = await fetch(`${API_BASE_URL}/auth/signup`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: formData.name,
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
        // onSignup(result.user);
      } else {
        setError(result.message || 'Signup failed');
      }
    } catch (err) {
      console.error('Signup error:', err);
      setError('Network error. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  // Password strength indicator
  const getPasswordStrength = () => {
    const password = formData.password;
    if (password.length === 0) return { strength: 0, label: '', color: '' };
    if (password.length < 6) return { strength: 1, label: 'Weak', color: styles.strengthWeak };
    if (password.length < 8) return { strength: 2, label: 'Fair', color: styles.strengthFair };
    if (password.length >= 8 && /[A-Z]/.test(password) && /[0-9]/.test(password)) {
      return { strength: 4, label: 'Strong', color: styles.strengthStrong };
    }
    return { strength: 3, label: 'Good', color: styles.strengthGood };
  };

  const passwordStrength = getPasswordStrength();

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

          {/* Signup Card */}
          <div className={styles.signupCard}>
            <div className={styles.titleSection}>
              <h2 className={styles.title}>Create Account</h2>
              <p className={styles.subtitle}>Join thousands of content creators</p>
            </div>

            <div className={styles.form}>
              {/* Name Field */}
              <div className={styles.fieldContainer}>
                <div className={`${styles.inputGroup} ${styles.inputGroupFocus}`}>
                  <User className={styles.inputIcon} />
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    className={styles.input}
                    placeholder="Enter your full name"
                    required
                    disabled={loading}
                  />
                </div>
              </div>

              {/* Email Field */}
              <div className={styles.fieldContainer}>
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
                <div className={`${styles.inputGroup} ${styles.inputGroupFocus}`}>
                  <Lock className={styles.inputIcon} />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    name="password"
                    value={formData.password}
                    onChange={handleInputChange}
                    className={styles.inputWithButton}
                    placeholder="Create a secure password"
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
                
                {/* Password Strength Indicator */}
                {formData.password && (
                  <div className={styles.passwordStrength}>
                    <div className={styles.strengthHeader}>
                      <span className={styles.strengthLabel}>Password Strength</span>
                      <span className={`${styles.strengthValue} ${
                        passwordStrength.strength === 1 ? styles.strengthTextWeak :
                        passwordStrength.strength === 2 ? styles.strengthTextFair :
                        passwordStrength.strength === 3 ? styles.strengthTextGood :
                        styles.strengthTextStrong
                      }`}>
                        {passwordStrength.label}
                      </span>
                    </div>
                    <div className={styles.strengthBars}>
                      {[1, 2, 3, 4].map((level) => (
                        <div
                          key={level}
                          className={`${styles.strengthBar} ${
                            level <= passwordStrength.strength 
                              ? passwordStrength.color 
                              : styles.strengthBarEmpty
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Confirm Password Field */}
              <div className={styles.fieldContainer}>
                <div className={`${styles.inputGroup} ${styles.inputGroupFocus}`}>
                  <Lock className={styles.inputIcon} />
                  <input
                    type="password"
                    name="confirmPassword"
                    value={formData.confirmPassword}
                    onChange={handleInputChange}
                    className={styles.inputWithButton}
                    placeholder="Confirm your password"
                    required
                    disabled={loading}
                  />
                  {/* Password Match Indicator */}
                  {formData.confirmPassword && (
                    <div className={styles.matchIndicator}>
                      {formData.password === formData.confirmPassword ? (
                        <Check className={styles.matchIconSuccess} />
                      ) : (
                        <div className={styles.matchIconError}></div>
                      )}
                    </div>
                  )}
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
                onClick={handleSubmit}
                className={styles.submitButton}
                disabled={loading}
              >
                {loading ? 'Creating Account...' : 'Create Account'}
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

            {/* Login Link */}
            <div className={styles.loginSection}>
              <p className={styles.loginText}>Already have an account?</p>
              <button
                onClick={switchToLogin}
                className={styles.loginButton}
                disabled={loading}
              >
                Sign In Instead
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SignupPage;