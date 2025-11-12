

import { useState } from 'react';
import { Eye, EyeOff, Languages, ArrowLeft, Mail, Lock, User, Check, Zap, Globe, Shield } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import styles from './SignupPage.module.css';

const SignupPage = ({ onBackToLanding, switchToLogin }) => {
  const { register } = useAuth();
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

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

    setIsLoading(true);
    try {
      await register(formData.name, formData.email, formData.password);
      // Navigation will be handled by the main component
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed. Please try again.');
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
            {/* Logo */}
            <div className={styles.logoContainer}>
              <div className={styles.logoIcon}>
                <Languages className={styles.logoIconSvg} />
              </div>
              <span className={styles.logoText}>DubMaster</span>
            </div>

            <div className={styles.titleSection}>
              <h2 className={styles.title}>Create Account</h2>
              <p className={styles.subtitle}>Join thousands of content creators</p>
            </div>

            {/* Benefits */}
            <div className={styles.benefitsGrid}>
              <div className={styles.benefitItem}>
                <Check className={styles.benefitIcon} />
                Free to start
              </div>
              <div className={styles.benefitItem}>
                <Check className={styles.benefitIcon} />
                10+ Languages
              </div>
              <div className={styles.benefitItem}>
                <Check className={styles.benefitIcon} />
                AI-Powered
              </div>
              <div className={styles.benefitItem}>
                <Check className={styles.benefitIcon} />
                Fast Processing
              </div>
            </div>

            <form onSubmit={handleSubmit} className={styles.form}>
              {/* Name Field */}
              <div className={styles.fieldContainer}>
                <label className={styles.fieldLabel}>Full Name</label>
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
                  />
                </div>
              </div>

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
                    placeholder="Create a secure password"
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
                      {[1, 2, 3, 4].map(level => (
                        <div 
                          key={level} 
                          className={`${styles.strengthBar} ${
                            level <= passwordStrength.strength ? 
                            passwordStrength.color : 
                            styles.strengthBarEmpty
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Confirm Password Field */}
              <div className={styles.fieldContainer}>
                <label className={styles.fieldLabel}>Confirm Password</label>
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
                type="submit"
                disabled={isLoading}
                className={styles.submitButton}
              >
                {isLoading ? 'Creating Account...' : 'Create Account'}
              </button>
            </form>

            {/* Terms */}
            <p className={styles.termsText}>
              By creating an account, you agree to our{' '}
              <span className={styles.termsLink}>Terms of Service</span> and{' '}
              <span className={styles.termsLink}>Privacy Policy</span>
            </p>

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
              >
                Sign In Instead
              </button>
            </div>
          </div>

          {/* Features Preview */}
          <div className={styles.featuresPreview}>
            <h3 className={styles.featuresTitle}>What you'll get</h3>
            <div className={styles.featuresList}>
              <div className={styles.featureItem}>
                <div className={`${styles.featureIconContainer} ${styles.featureIcon1}`}>
                  <Languages className={styles.featureIconSvg} />
                </div>
                Dub videos in 10+ Indian languages
              </div>
              <div className={styles.featureItem}>
                <div className={`${styles.featureIconContainer} ${styles.featureIcon2}`}>
                  <Zap className={styles.featureIconSvg} />
                </div>
                AI-powered voice synthesis
              </div>
              <div className={styles.featureItem}>
                <div className={`${styles.featureIconContainer} ${styles.featureIcon3}`}>
                  <Shield className={styles.featureIconSvg} />
                </div>
                Professional quality output
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SignupPage;
