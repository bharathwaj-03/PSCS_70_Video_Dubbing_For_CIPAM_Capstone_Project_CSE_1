/* components/TopNavbar.js
import { Languages, ChevronDown, User, LogOut, Settings as SettingsIcon } from 'lucide-react';
import { useState, useRef, useEffect } from 'react';

const TopNavbar = ({ user, onLogout }) => {
  const [showDropdown, setShowDropdown] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setShowDropdown(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  return (
    <header className="h-16 bg-slate-800 border-b border-gray-700 flex items-center justify-between px-6">
      <div className="flex items-center space-x-4">
        <h2 className="text-xl font-semibold text-white">Welcome back, {user.name.split(' ')[0]}</h2>
      </div>

      <div className="flex items-center space-x-4">
        {/* Language Selector *
        <div className="flex items-center space-x-2 text-gray-300">
          <Languages className="w-5 h-5" />
          <select className="bg-slate-700 border border-gray-600 rounded-lg px-3 py-2 text-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
            <option>English</option>
            <option>हिंदी</option>
            <option>தமிழ்</option>
          </select>
        </div>

        {/* Profile Dropdown *
        <div className="relative" ref={dropdownRef}>
          <button
            onClick={() => setShowDropdown(!showDropdown)}
            className="flex items-center space-x-2 hover:bg-slate-700 rounded-lg px-3 py-2 transition-colors"
          >
            <img
              src={user.avatar}
              alt={user.name}
              className="w-8 h-8 rounded-full"
            />
            <ChevronDown className="w-4 h-4 text-gray-400" />
          </button>

          {showDropdown && (
            <div className="absolute right-0 top-full mt-2 w-48 bg-slate-800 border border-gray-700 rounded-lg shadow-lg z-50">
              <div className="p-4 border-b border-gray-700">
                <p className="text-white font-medium">{user.name}</p>
                <p className="text-gray-400 text-sm">{user.email}</p>
              </div>
              <div className="py-2">
                <button className="w-full text-left px-4 py-2 text-gray-300 hover:bg-slate-700 hover:text-white transition-colors flex items-center">
                  <User className="w-4 h-4 mr-2" />
                  Profile
                </button>
                <button className="w-full text-left px-4 py-2 text-gray-300 hover:bg-slate-700 hover:text-white transition-colors flex items-center">
                  <SettingsIcon className="w-4 h-4 mr-2" />
                  Account Settings
                </button>
                <hr className="border-gray-700 my-2" />
                <button
                  onClick={onLogout}
                  className="w-full text-left px-4 py-2 text-red-400 hover:bg-red-600 hover:text-white transition-colors flex items-center"
                >
                  <LogOut className="w-4 h-4 mr-2" />
                  Sign Out
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default TopNavbar;*/
import { Languages, ChevronDown, User, LogOut, Settings } from 'lucide-react';
import { useState, useRef, useEffect } from 'react';
import styles from './TopNavBar.module.css';

const TopNavbar = ({ user, onLogout }) => {
  const [showDropdown, setShowDropdown] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setShowDropdown(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  // Mock user data for demo
  const mockUser = user || {
    name: "John Doe",
    email: "john.doe@example.com",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face"
  };

  return (
    <header className={styles.navbar}>
      {/* Background Gradient */}
      <div className={styles.navbarBackground}></div>
      
      <div className={styles.navbarContent}>
        <div className={styles.leftSection}>
          {/*<div className={styles.welcomeContainer}>
            <h2 className={styles.welcomeText}>
              Welcome back, <span className={styles.userName}>{mockUser.name.split(' ')[0]}</span>
            </h2>
            <div className={styles.welcomeGlow}></div>
          </div>*/}
        </div>

        <div className={styles.rightSection}>
          {/* Language Selector */}
          <div className={styles.languageSelector}>
            <div className={styles.languageContainer}>
              <Languages className={styles.languageIcon} />
              <select className={styles.languageSelect}>
                <option>English</option>
                <option>हिंदी</option>
                <option>தமிழ்</option>
                <option>తెలుగు</option>
                <option>ಕನ್ನಡ</option>
              </select>
              <ChevronDown className={styles.selectArrow} />
            </div>
          </div>

          {/* Profile Dropdown */}
          <div className={styles.profileSection} ref={dropdownRef}>
            <button
              onClick={() => setShowDropdown(!showDropdown)}
              className={styles.profileButton}
            >
              <div className={styles.avatarContainer}>
                <img
                  src={mockUser.avatar}
                  alt={mockUser.name}
                  className={styles.avatar}
                />
                <div className={styles.avatarRing}></div>
              </div>
              <div className={styles.profileInfo}>
                <span className={styles.profileName}>{mockUser.name}</span>
                <span className={styles.profileEmail}>{mockUser.email}</span>
              </div>
              <ChevronDown className={`${styles.dropdownArrow} ${showDropdown ? styles.dropdownArrowOpen : ''}`} />
            </button>

            {showDropdown && (
              <div className={styles.dropdown}>
                <div className={styles.dropdownHeader}>
                  <div className={styles.dropdownAvatar}>
                    <img src={mockUser.avatar} alt={mockUser.name} />
                  </div>
                  <div className={styles.dropdownUserInfo}>
                    <p className={styles.dropdownName}>{mockUser.name}</p>
                    <p className={styles.dropdownEmail}>{mockUser.email}</p>
                  </div>
                </div>
                
                <div className={styles.dropdownMenu}>
                  <button className={styles.dropdownItem}>
                    <User className={styles.dropdownIcon} />
                    <span>Profile</span>
                  </button>
                  <button className={styles.dropdownItem}>
                    <Settings className={styles.dropdownIcon} />
                    <span>Account Settings</span>
                  </button>
                  <hr className={styles.dropdownDivider} />
                  <button
                    onClick={onLogout}
                    className={`${styles.dropdownItem} ${styles.logoutItem}`}
                  >
                    <LogOut className={styles.dropdownIcon} />
                    <span>Sign Out</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default TopNavbar;