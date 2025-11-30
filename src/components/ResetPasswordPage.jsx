import { useState, useEffect } from 'react';
import { Eye, EyeOff, Lock, ArrowLeft, Check, AlertCircle } from 'lucide-react';
import styles from './LoginPage.module.css'; // Reuse login page styles

const API_BASE_URL = 'http://localhost:5000/api';

const ResetPasswordPage = ({ token, onBackToLogin }) => {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [formData, setFormData] = useState({
    newPassword: '',
    confirmPassword: ''
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    setError('');

    if (formData.newPassword.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }

    if (formData.newPassword !== formData.confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    setLoading(true);

    try {
      const response = await fetch(`${API_BASE_URL}/auth/reset-password`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          token: token,
          newPassword: formData.newPassword
        })
      });

      const result = await response.json();

      if (result.success) {
        setSuccess(true);
        setTimeout(() => {
          onBackToLogin();
        }, 2000);
      } else {
        setError(result.message || 'Failed to reset password');
      }
    } catch (err) {
      console.error('Reset password error:', err);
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
    const password = formData.newPassword;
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
          {/* Floating Back to Login Button */}
          <div className={styles.floatingBackButton} onClick={onBackToLogin}>
            <div className={styles.floatingButtonInner}>
              <ArrowLeft className={styles.floatingButtonIcon} />
              <span className={styles.floatingButtonText}>Back to Login</span>
            </div>
            <div className={styles.floatingButtonRipple}></div>
          </div>

          {/* Reset Password Card */}
          <div className={styles.loginCard}>
            {!success ? (
              <>
                <div className={styles.titleSection}>
                  <h2 className={styles.title}>Create New Password</h2>
                  <p className={styles.subtitle}>Enter your new password below</p>
                </div>

                <div className={styles.form}>
                  {/* New Password Field */}
                  <div className={styles.fieldContainer}>
                    <label className={styles.fieldLabel}>New Password</label>
                    <div className={`${styles.inputGroup} ${styles.inputGroupFocus}`}>
                      <Lock className={styles.inputIcon} />
                      <input
                        type={showPassword ? 'text' : 'password'}
                        name="newPassword"
                        value={formData.newPassword}
                        onChange={handleInputChange}
                        className={styles.inputWithButton}
                        placeholder="Enter new password"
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
                    {formData.newPassword && (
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
                    <label className={styles.fieldLabel}>Confirm Password</label>
                    <div className={`${styles.inputGroup} ${styles.inputGroupFocus}`}>
                      <Lock className={styles.inputIcon} />
                      <input
                        type={showConfirmPassword ? 'text' : 'password'}
                        name="confirmPassword"
                        value={formData.confirmPassword}
                        onChange={handleInputChange}
                        className={styles.inputWithButton}
                        placeholder="Confirm new password"
                        required
                        disabled={loading}
                      />
                      <button
                        type="button"
                        onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                        className={styles.passwordToggle}
                        disabled={loading}
                      >
                        {showConfirmPassword ? <EyeOff className={styles.eyeIcon} /> : <Eye className={styles.eyeIcon} />}
                      </button>
                      {/* Password Match Indicator */}
                      {formData.confirmPassword && (
                        <div className={styles.matchIndicator}>
                          {formData.newPassword === formData.confirmPassword ? (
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
                    {loading ? 'Resetting Password...' : 'Reset Password'}
                  </button>
                </div>
              </>
            ) : (
              <>
                {/* Success View */}
                <div className={styles.successView}>
                  <div className={styles.successIcon}>
                    <Check size={64} />
                  </div>
                  <h2 className={styles.successTitle}>Password Reset Successfully!</h2>
                  <p className={styles.successSubtitle}>
                    Your password has been reset. Redirecting to login...
                  </p>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResetPasswordPage;