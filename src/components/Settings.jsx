

import { Save, User, Bell, Globe, Shield, CreditCard, Lock, Smartphone } from 'lucide-react';
import { useState } from 'react';
import styles from './Settings.module.css';
import Sidebar from './Sidebar';
import TopNavbar from './TopNavBar';

const Settings = ({ user }) => {
  const [settings, setSettings] = useState({
    defaultLanguage: 'hi',
    notifications: {
      email: true,
      processing: true,
      marketing: false
    },
    quality: 'high',
    autoDownload: false
  });

   const [activeTab, setActiveTab] = useState('dashboard');
const [isCollapsed, setIsCollapsed] = useState(false);

  const languages = [
    { code: 'hi', name: 'Hindi' },
    { code: 'ta', name: 'Tamil' },
    { code: 'te', name: 'Telugu' },
    { code: 'kn', name: 'Kannada' },
    { code: 'ml', name: 'Malayalam' },
    { code: 'gu', name: 'Gujarati' },
    { code: 'mr', name: 'Marathi' },
    { code: 'bn', name: 'Bengali' },
  ];

  const handleSave = () => {
    // Save settings logic here
    alert('Settings saved successfully!');
  };

  return (
    <div className={styles.container}>
      {/* Animated Background */}

         <Sidebar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        isCollapsed={isCollapsed}
        setIsCollapsed={setIsCollapsed}
      />
      
           <TopNavbar />
      <div className={styles.backgroundOverlay}>
        <div className={styles.bgCircle1}></div>
        <div className={styles.bgCircle2}></div>
        <div className={styles.bgCircle3}></div>
      </div>

      <div className={styles.content}>
        {/* Header */}
        <div className={styles.header}>
          <h1 className={styles.title}>Settings</h1>
          <p className={styles.subtitle}>Customize your experience and preferences</p>
        </div>
        
        <div className={styles.settingsGrid}>
          {/* Profile Settings */}
          <div className={styles.settingsSection}>
            <div className={styles.sectionHeader}>
              <div className={styles.sectionIconContainer}>
                <User className={styles.sectionIcon} />
              </div>
              <div>
                <h2 className={styles.sectionTitle}>Profile Settings</h2>
                <p className={styles.sectionSubtitle}>Manage your account information</p>
              </div>
            </div>
            
            <div className={styles.sectionContent}>
              <div className={styles.formGrid}>
                <div className={styles.inputGroup}>
                  <label className={styles.inputLabel}>Full Name</label>
                  <input
                    type="text"
                    defaultValue={user?.name || 'John Doe'}
                    className={styles.input}
                    placeholder="Enter your full name"
                  />
                </div>
                
                <div className={styles.inputGroup}>
                  <label className={styles.inputLabel}>Email Address</label>
                  <input
                    type="email"
                    defaultValue={user?.email || 'john@example.com'}
                    className={styles.input}
                    placeholder="Enter your email"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Dubbing Preferences */}
          <div className={styles.settingsSection}>
            <div className={styles.sectionHeader}>
              <div className={styles.sectionIconContainer}>
                <Globe className={styles.sectionIcon} />
              </div>
              <div>
                <h2 className={styles.sectionTitle}>Dubbing Preferences</h2>
                <p className={styles.sectionSubtitle}>Configure your dubbing settings</p>
              </div>
            </div>
            
            <div className={styles.sectionContent}>
              <div className={styles.formGrid}>
                <div className={styles.inputGroup}>
                  <label className={styles.inputLabel}>Default Target Language</label>
                  <div className={styles.selectWrapper}>
                    <Globe className={styles.selectIcon} />
                    <select
                      value={settings.defaultLanguage}
                      onChange={(e) => setSettings(prev => ({ ...prev, defaultLanguage: e.target.value }))}
                      className={styles.select}
                    >
                      {languages.map(lang => (
                        <option key={lang.code} value={lang.code}>{lang.name}</option>
                      ))}
                    </select>
                  </div>
                </div>
                
                <div className={styles.inputGroup}>
                  <label className={styles.inputLabel}>Output Quality</label>
                  <div className={styles.selectWrapper}>
                    <Shield className={styles.selectIcon} />
                    <select
                      value={settings.quality}
                      onChange={(e) => setSettings(prev => ({ ...prev, quality: e.target.value }))}
                      className={styles.select}
                    >
                      <option value="standard">Standard (720p)</option>
                      <option value="high">High (1080p)</option>
                      <option value="ultra">Ultra (4K)</option>
                    </select>
                  </div>
                </div>
              </div>
              
              <div className={styles.checkboxGroup}>
                <label className={styles.checkboxLabel}>
                  <input
                    type="checkbox"
                    checked={settings.autoDownload}
                    onChange={(e) => setSettings(prev => ({ ...prev, autoDownload: e.target.checked }))}
                    className={styles.checkbox}
                  />
                  <span className={styles.checkboxIndicator}></span>
                  <span className={styles.checkboxText}>Auto-download completed videos</span>
                </label>
              </div>
            </div>
          </div>

          {/* Notifications */}
          <div className={styles.settingsSection}>
            <div className={styles.sectionHeader}>
              <div className={styles.sectionIconContainer}>
                <Bell className={styles.sectionIcon} />
              </div>
              <div>
                <h2 className={styles.sectionTitle}>Notification Preferences</h2>
                <p className={styles.sectionSubtitle}>Choose what notifications you receive</p>
              </div>
            </div>
            
            <div className={styles.sectionContent}>
              <div className={styles.notificationsList}>
                <label className={styles.checkboxLabel}>
                  <input
                    type="checkbox"
                    checked={settings.notifications.email}
                    onChange={(e) => setSettings(prev => ({
                      ...prev,
                      notifications: { ...prev.notifications, email: e.target.checked }
                    }))}
                    className={styles.checkbox}
                  />
                  <span className={styles.checkboxIndicator}></span>
                  <div className={styles.notificationInfo}>
                    <span className={styles.notificationTitle}>Email notifications</span>
                    <span className={styles.notificationDescription}>Receive important updates via email</span>
                  </div>
                </label>
                
                <label className={styles.checkboxLabel}>
                  <input
                    type="checkbox"
                    checked={settings.notifications.processing}
                    onChange={(e) => setSettings(prev => ({
                      ...prev,
                      notifications: { ...prev.notifications, processing: e.target.checked }
                    }))}
                    className={styles.checkbox}
                  />
                  <span className={styles.checkboxIndicator}></span>
                  <div className={styles.notificationInfo}>
                    <span className={styles.notificationTitle}>Processing status updates</span>
                    <span className={styles.notificationDescription}>Get notified when your videos are ready</span>
                  </div>
                </label>
                
                <label className={styles.checkboxLabel}>
                  <input
                    type="checkbox"
                    checked={settings.notifications.marketing}
                    onChange={(e) => setSettings(prev => ({
                      ...prev,
                      notifications: { ...prev.notifications, marketing: e.target.checked }
                    }))}
                    className={styles.checkbox}
                  />
                  <span className={styles.checkboxIndicator}></span>
                  <div className={styles.notificationInfo}>
                    <span className={styles.notificationTitle}>Marketing and promotional emails</span>
                    <span className={styles.notificationDescription}>Stay updated with new features and offers</span>
                  </div>
                </label>
              </div>
            </div>
          </div>

          {/* Security */}
          <div className={styles.settingsSection}>
            <div className={styles.sectionHeader}>
              <div className={styles.sectionIconContainer}>
                <Shield className={styles.sectionIcon} />
              </div>
              <div>
                <h2 className={styles.sectionTitle}>Security</h2>
                <p className={styles.sectionSubtitle}>Protect your account and data</p>
              </div>
            </div>
            
            <div className={styles.sectionContent}>
              <div className={styles.securityActions}>
                <button className={styles.securityButton}>
                  <Lock className={styles.actionIcon} />
                  <div className={styles.actionContent}>
                    <span className={styles.actionTitle}>Change Password</span>
                    <span className={styles.actionDescription}>Update your account password</span>
                  </div>
                </button>
                
                <button className={styles.securityButton}>
                  <Smartphone className={styles.actionIcon} />
                  <div className={styles.actionContent}>
                    <span className={styles.actionTitle}>Enable 2FA</span>
                    <span className={styles.actionDescription}>Add extra security to your account</span>
                  </div>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Save Button */}
        <div className={styles.saveSection}>
          <button
            onClick={handleSave}
            className={styles.saveButton}
          >
            <Save className={styles.saveIcon} />
            Save Changes
          </button>
        </div>
      </div>
    </div>
  );
};

export default Settings;
