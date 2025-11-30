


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
    console.log("user in topnavbar: ", user);

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const mockUser = user || {
    name: "Bharathwaj V",
    email: "bharathwajjvr@gmail.com",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face"
  };

  return (
    <header className={styles.navbar}>
      {/* Background Gradient */}
      <div className={styles.navbarBackground}></div>
      
      <div className={styles.navbarContent}>
        <div className={styles.leftSection}>
        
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