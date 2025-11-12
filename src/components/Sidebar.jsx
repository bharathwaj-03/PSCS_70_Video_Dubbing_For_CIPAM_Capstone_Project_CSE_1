
/* components/Sidebar.js
i*/
import { useState } from 'react';
import {
  Home,
  Video,
  Library,
  Settings,
  LogOut,
  Languages,
  ChevronLeft,
  ChevronRight,
  Search
} from 'lucide-react';
import styles from './Sidebar.module.css';

const Sidebar = ({ activeTab, setActiveTab, onLogout, user, isCollapsed, setIsCollapsed }) => {
  const [searchValue, setSearchValue] = useState('');

  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: Home },
    { id: 'dubbing', label: 'Dubbing Engine', icon: Video },
    { id: 'library', label: 'Video Library', icon: Library },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  return (
    <div className={`${styles.sidebar} ${isCollapsed ? styles.collapsed : ''}`}>
      {/* Logo Section */}
      <div className={styles.logoSection}>
        <div className={styles.logoContainer}>
          {!isCollapsed && (
            <div className={styles.logoContent}>
              <div className={styles.logoIcon}>
                <Languages className={styles.logoIconSvg} />
              </div>
              <span className={styles.logoText}>DubMaster</span>
            </div>
          )}
          <button
            onClick={() => setIsCollapsed(!isCollapsed)}
            className={styles.collapseButton}
          >
            {isCollapsed ? <ChevronRight className={styles.collapseIcon} /> : <ChevronLeft className={styles.collapseIcon} />}
          </button>
        </div>
      </div>

      {/* Search Bar */}
      {!isCollapsed && (
        <div className={styles.searchSection}>
          <div className={styles.searchContainer}>
            <Search className={styles.searchIcon} />
            <input
              type="text"
              placeholder="Search"
              value={searchValue}
              onChange={(e) => setSearchValue(e.target.value)}
              className={styles.searchInput}
            />
          </div>
        </div>
      )}

      {/* Navigation */}
      <nav className={styles.navigation}>
        <ul className={styles.menuList}>
          {menuItems.map((item, index) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <li key={item.id} className={styles.menuItem}>
                <button
                  onClick={() => setActiveTab(item.id)}
                  className={`${styles.menuButton} ${isActive ? styles.menuButtonActive : ''}`}
                >
                  <div className={styles.menuButtonInner}>
                    <div className={`${styles.menuIconContainer} ${isActive ? styles.menuIconActive : ''}`}>
                      <Icon className={styles.menuIcon} />
                    </div>
                    {!isCollapsed && (
                      <span className={styles.menuLabel}>{item.label}</span>
                    )}
                  </div>
                  {isActive && <div className={styles.activeIndicator}></div>}
                </button>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* User Profile Section */}
      <div className={styles.userSection}>
        {!isCollapsed ? (
          <div className={styles.userProfile}>
            <div className={styles.userInfo}>
              <div className={styles.userAvatarContainer}>
                <img
                  src={user.avatar || "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=40&h=40&fit=crop&crop=face"}
                  alt={user.name}
                  className={styles.userAvatar}
                />
              </div>
              <div className={styles.userDetails}>
                <p className={styles.userName}>{user.name}</p>
                <p className={styles.userEmail}>{user.email}</p>
              </div>
            </div>
          </div>
        ) : (
          <div className={styles.userProfileCollapsed}>
            <div className={styles.userAvatarContainer}>
              <img
                src={user.avatar || "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=40&h=40&fit=crop&crop=face"}
                alt={user.name}
                className={styles.userAvatar}
              />
            </div>
          </div>
        )}

        <button
          onClick={onLogout}
          className={styles.logoutButton}
        >
          <div className={styles.logoutButtonInner}>
            <LogOut className={styles.logoutIcon} />
            {!isCollapsed && <span className={styles.logoutText}>Logout</span>}
          </div>
        </button>
      </div>
    </div>
  );
};

export default Sidebar;