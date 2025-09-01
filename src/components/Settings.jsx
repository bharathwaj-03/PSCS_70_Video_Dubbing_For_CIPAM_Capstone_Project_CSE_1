/* components/Settings.js
import { Save, User, Bell, Globe, Shield, CreditCard } from 'lucide-react';
import { useState } from 'react';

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
    <div className="p-6">
      <h1 className="text-3xl font-bold text-white mb-8">Settings</h1>
      
      <div className="max-w-4xl space-y-8">
        {/* Profile Settings *
        <div className="bg-slate-800 rounded-xl border border-gray-700 p-6">
          <h2 className="text-xl font-semibold text-white mb-6 flex items-center">
            <User className="w-6 h-6 mr-2" />
            Profile Settings
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Full Name</label>
              <input
                type="text"
                defaultValue={user.name}
                className="w-full py-3 px-4 bg-slate-700 border border-gray-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Email Address</label>
              <input
                type="email"
                defaultValue={user.email}
                className="w-full py-3 px-4 bg-slate-700 border border-gray-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>
        </div>

        {/* Dubbing Preferences *
        <div className="bg-slate-800 rounded-xl border border-gray-700 p-6">
          <h2 className="text-xl font-semibold text-white mb-6 flex items-center">
            <Globe className="w-6 h-6 mr-2" />
            Dubbing Preferences
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Default Target Language</label>
              <select
                value={settings.defaultLanguage}
                onChange={(e) => setSettings(prev => ({ ...prev, defaultLanguage: e.target.value }))}
                className="w-full py-3 px-4 bg-slate-700 border border-gray-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                {languages.map(lang => (
                  <option key={lang.code} value={lang.code}>{lang.name}</option>
                ))}
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Output Quality</label>
              <select
                value={settings.quality}
                onChange={(e) => setSettings(prev => ({ ...prev, quality: e.target.value }))}
                className="w-full py-3 px-4 bg-slate-700 border border-gray-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="standard">Standard (720p)</option>
                <option value="high">High (1080p)</option>
                <option value="ultra">Ultra (4K)</option>
              </select>
            </div>
          </div>
          
          <div className="mt-6">
            <label className="flex items-center">
              <input
                type="checkbox"
                checked={settings.autoDownload}
                onChange={(e) => setSettings(prev => ({ ...prev, autoDownload: e.target.checked }))}
                className="w-4 h-4 text-blue-600 bg-slate-700 border-gray-600 rounded focus:ring-blue-500"
              />
              <span className="ml-3 text-gray-300">Auto-download completed videos</span>
            </label>
          </div>
        </div>

        {/* Notifications *
        <div className="bg-slate-800 rounded-xl border border-gray-700 p-6">
          <h2 className="text-xl font-semibold text-white mb-6 flex items-center">
            <Bell className="w-6 h-6 mr-2" />
            Notification Preferences
          </h2>
          
          <div className="space-y-4">
            <label className="flex items-center">
              <input
                type="checkbox"
                checked={settings.notifications.email}
                onChange={(e) => setSettings(prev => ({
                  ...prev,
                  notifications: { ...prev.notifications, email: e.target.checked }
                }))}
                className="w-4 h-4 text-blue-600 bg-slate-700 border-gray-600 rounded focus:ring-blue-500"
              />
              <span className="ml-3 text-gray-300">Email notifications</span>
            </label>
            
            <label className="flex items-center">
              <input
                type="checkbox"
                checked={settings.notifications.processing}
                onChange={(e) => setSettings(prev => ({
                  ...prev,
                  notifications: { ...prev.notifications, processing: e.target.checked }
                }))}
                className="w-4 h-4 text-blue-600 bg-slate-700 border-gray-600 rounded focus:ring-blue-500"
              />
              <span className="ml-3 text-gray-300">Processing status updates</span>
            </label>
            
            <label className="flex items-center">
              <input
                type="checkbox"
                checked={settings.notifications.marketing}
                onChange={(e) => setSettings(prev => ({
                  ...prev,
                  notifications: { ...prev.notifications, marketing: e.target.checked }
                }))}
                className="w-4 h-4 text-blue-600 bg-slate-700 border-gray-600 rounded focus:ring-blue-500"
              />
              <span className="ml-3 text-gray-300">Marketing and promotional emails</span>
            </label>
          </div>
        </div>

        {/* Security *
        <div className="bg-slate-800 rounded-xl border border-gray-700 p-6">
          <h2 className="text-xl font-semibold text-white mb-6 flex items-center">
            <Shield className="w-6 h-6 mr-2" />
            Security
          </h2>
          
          <div className="space-y-4">
            <button className="bg-blue-600 hover:bg-blue-700 text-white py-3 px-6 rounded-lg font-medium transition-colors">
              Change Password
            </button>
            <button className="bg-gray-600 hover:bg-gray-700 text-white py-3 px-6 rounded-lg font-medium transition-colors ml-4">
              Enable 2FA
            </button>
          </div>
        </div>

        {/* Save Button *
        <div className="flex justify-end">
          <button
            onClick={handleSave}
            className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white py-3 px-8 rounded-lg font-semibold transition-all transform hover:scale-105 flex items-center"
          >
            <Save className="w-5 h-5 mr-2" />
            Save Changes
          </button>
        </div>
      </div>
    </div>
  );
};

export default Settings;*/

import { Save, User, Bell, Globe, Shield, CreditCard, Lock, Smartphone } from 'lucide-react';
import { useState } from 'react';
import styles from './Settings.module.css';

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
