import { useState,useEffect } from 'react';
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
import {useRouter} from 'next/navigation';
import styles from './Sidebar.module.css';
import { usePathname } from 'next/navigation';

const Sidebar = ({ activeTab, setActiveTab, onLogout, user, isCollapsed, setIsCollapsed, isDubbingInProgress = false }) => {
  const [searchValue, setSearchValue] = useState('');
  const router = useRouter();
   const pathname = usePathname();

  useEffect(() => {
    const pathMap = {
      dashboard: '/dashboard',
      dubbing: '/dubbing',
      library: '/library',
      settings: '/settings'
    };

    const pathToIdMap = Object.fromEntries(
      Object.entries(pathMap).map(([key, value]) => [value, key])
    );

    const tabId = pathToIdMap[pathname] || 'dashboard';
    setActiveTab(tabId);
  }, [pathname, setActiveTab]);

  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: Home },
    { id: 'dubbing', label: 'Dubbing Engine', icon: Video },
    { id: 'library', label: 'Video Library', icon: Library },
    { id: 'settings', label: 'Settings', icon: Settings },
  
  ];

             const pathMap = {
    dashboard: '/dashboard',
    dubbing: '/dubbing',
    library: '/library',
    settings: '/settings',
  
  };
  

 const handleMenuClick = (itemId, path) => {
    if (isDubbingInProgress && itemId !== 'dubbing') {
      return;
    }
    setActiveTab(itemId); 
    router.push(path);
  };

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
            disabled={isDubbingInProgress}
            title={isDubbingInProgress ? "Wait until dubbing process completion" : ""}
            style={{
              opacity: isDubbingInProgress ? 0.5 : 1,
              cursor: isDubbingInProgress ? 'not-allowed' : 'pointer'
            }}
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
              disabled={isDubbingInProgress}
              title={isDubbingInProgress ? "Wait until dubbing process completion" : ""}
              style={{
                opacity: isDubbingInProgress ? 0.5 : 1,
                cursor: isDubbingInProgress ? 'not-allowed' : 'text'
              }}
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
            const isDisabled = isDubbingInProgress && item.id !== 'dubbing';


            
            return (
            <li key={item.id} className={styles.menuItem}>
      <button
        onClick={() => handleMenuClick(item.id, pathMap[item.id])}
        className={`${styles.menuButton} ${isActive ? styles.menuButtonActive : ''}`}
        disabled={isDisabled}
        title={isDisabled ? "Wait until dubbing process completion" : ""}
        style={{
          opacity: isDisabled ? 0.5 : 1,
          cursor: isDisabled ? 'not-allowed' : 'pointer',
          pointerEvents: isDisabled ? 'none' : 'auto'
        }}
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
                  
                  {/* Tooltip for disabled items */}
                  {isDisabled && (
                    <div className={styles.disabledTooltip}>
                      Wait until dubbing process completion
                    </div>
                  )}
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
              {/* <div className={styles.userAvatarContainer}>
                <img
                  src={user.avatar || "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=40&h=40&fit=crop&crop=face"}
                  alt={user.name}
                  className={styles.userAvatar}
                />
              </div> */}
              <div className={styles.userDetails}>
                <p className={styles.userName}></p>
                <p className={styles.userEmail}></p>
              </div>
            </div>
          </div>
        ) : (
          <div className={styles.userProfileCollapsed}>
            {/* <div className={styles.userAvatarContainer}>
              <img
                src={user.avatar || "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=40&h=40&fit=crop&crop=face"}
                alt={user.name}
                className={styles.userAvatar}
              />
            </div> */}
          </div>
        )}
{/* Logout Button - Fixed Bottom */}
<div className={styles.logoutSection}>
  <button
    onClick={() => handleMenuClick("login", "/login")}
    className={styles.logoutButton}
    disabled={isDubbingInProgress}
  >
    <LogOut className={styles.logoutIcon} />
    {!isCollapsed && <span className={styles.logoutLabel}>Logout</span>}
  </button>
</div>

     
      </div>
    </div>
  );
};

export default Sidebar;