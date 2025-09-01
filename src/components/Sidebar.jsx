
/* components/Sidebar.js
import { useState } from 'react';
import { 
  Home, 
  Video, 
  Library, 
  Settings, 
  LogOut, 
  Languages,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';

const Sidebar = ({ activeTab, setActiveTab, onLogout, user, isCollapsed, setIsCollapsed }) => {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: Home },
    { id: 'dubbing', label: 'Dubbing Engine', icon: Video },
    { id: 'library', label: 'Video Library', icon: Library },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  return (
    <div className={`${isCollapsed ? 'w-16' : 'w-64'} h-screen bg-slate-800 border-r border-gray-700 flex flex-col transition-all duration-300`}>
      {/* Logo *
      <div className="p-4 border-b border-gray-700">
        <div className="flex items-center justify-between">
          {!isCollapsed && (
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                <Languages className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold text-white">DubMaster</span>
            </div>
          )}
          <button
            onClick={() => setIsCollapsed(!isCollapsed)}
            className="p-1 hover:bg-gray-700 rounded text-gray-400 hover:text-white transition-colors"
          >
            {isCollapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Navigation *
      <nav className="flex-1 p-4">
        <ul className="space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon;
            return (
              <li key={item.id}>
                <button
                  onClick={() => setActiveTab(item.id)}
                  className={`w-full flex items-center ${isCollapsed ? 'justify-center' : 'justify-start'} px-3 py-3 rounded-lg transition-colors ${
                    activeTab === item.id
                      ? 'bg-blue-600 text-white'
                      : 'text-gray-300 hover:bg-gray-700 hover:text-white'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  {!isCollapsed && <span className="ml-3">{item.label}</span>}
                </button>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* User Profile 
      <div className="p-4 border-t border-gray-700">
        {!isCollapsed ? (
          <div className="flex items-center space-x-3 mb-4">
            <img
              src={user.avatar}
              alt={user.name}
              className="w-10 h-10 rounded-full"
            />
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-white truncate">{user.name}</p>
              <p className="text-xs text-gray-400 truncate">{user.email}</p>
            </div>
          </div>
        ) : (
          <div className="flex justify-center mb-4">
            <img
              src={user.avatar}
              alt={user.name}
              className="w-8 h-8 rounded-full"
            />
          </div>
        )}
        
        <button
          onClick={onLogout}
          className={`w-full flex items-center ${isCollapsed ? 'justify-center' : 'justify-start'} px-3 py-2 text-gray-300 hover:bg-red-600 hover:text-white rounded-lg transition-colors`}
        >
          <LogOut className="w-5 h-5" />
          {!isCollapsed && <span className="ml-3">Logout</span>}
        </button>
      </div>
    </div>
  );
};

export default Sidebar;*/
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