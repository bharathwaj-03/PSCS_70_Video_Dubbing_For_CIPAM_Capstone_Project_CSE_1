//DashboardLayout.jsx
import { Play, Download, Calendar, Clock, Eye, BarChart3, Video, Languages, Zap } from 'lucide-react';
import styles from './DashboardLayout.module.css';

const Dashboard = () => {
  const dubbedVideos = [
    {
      id: 1,
      title: "Marketing Presentation",
      originalLang: "English",
      dubbedLang: "Hindi",
      duration: "5:23",
      status: "Completed",
      date: "2025-08-28",
      thumbnail: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=300&h=200&fit=crop"
    },
    {
      id: 2,
      title: "Product Demo",
      originalLang: "English",
      dubbedLang: "Tamil",
      duration: "3:45",
      status: "Processing",
      date: "2025-08-29",
      thumbnail: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=300&h=200&fit=crop"
    },
    {
      id: 3,
      title: "Tutorial Series Ep 1",
      originalLang: "English",
      dubbedLang: "Telugu",
      duration: "8:12",
      status: "Completed",
      date: "2025-08-27",
      thumbnail: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=300&h=200&fit=crop"
    },
    {
      id: 4,
      title: "Company Overview",
      originalLang: "English",
      dubbedLang: "Kannada",
      duration: "4:56",
      status: "Completed",
      date: "2025-08-26",
      thumbnail: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=300&h=200&fit=crop"
    }
  ];

  const stats = [
    { 
      label: "Total Videos", 
      value: "24", 
      icon: Video,
      gradient: "from-emerald-500 to-teal-500",
      bgGradient: "from-emerald-500/10 to-teal-500/10",
      borderColor: "border-emerald-500/30"
    },
    { 
      label: "Processing", 
      value: "3", 
      icon: Clock,
      gradient: "from-amber-500 to-orange-500",
      bgGradient: "from-amber-500/10 to-orange-500/10",
      borderColor: "border-amber-500/30"
    },
    { 
      label: "Completed", 
      value: "21", 
      icon: BarChart3,
      gradient: "from-green-500 to-emerald-500",
      bgGradient: "from-green-500/10 to-emerald-500/10",
      borderColor: "border-green-500/30"
    },
    { 
      label: "Hours Saved", 
      value: "156", 
      icon: Zap,
      gradient: "from-violet-500 to-purple-500",
      bgGradient: "from-violet-500/10 to-purple-500/10",
      borderColor: "border-violet-500/30"
    }
  ];

  return (
    <div className={styles.container}>
      {/* Background Elements */}
      <div className={styles.backgroundOverlay}>
        <div className={styles.bgCircle1}></div>
        <div className={styles.bgCircle2}></div>
        <div className={styles.bgCircle3}></div>
      </div>

      <div className={styles.content}>
        {/* Header */}
        <div className={styles.header}>
          <h1 className={styles.title}>Dashboard</h1>
          <p className={styles.subtitle}>Track your video dubbing progress</p>
        </div>
        
        {/* Stats Cards */}
        <div className={styles.statsGrid}>
          {stats.map((stat, index) => {
            const IconComponent = stat.icon;
            return (
              <div key={index} className={`${styles.statCard} ${styles[`statCard${index + 1}`]}`}>
                <div className={styles.statCardInner}>
                  <div className={styles.statIconContainer}>
                    <IconComponent className={styles.statIcon} />
                  </div>
                  <div className={styles.statContent}>
                    <div className={styles.statValue}>{stat.value}</div>
                    <div className={styles.statLabel}>{stat.label}</div>
                  </div>
                </div>
                <div className={styles.statCardGlow}></div>
              </div>
            );
          })}
        </div>

        {/* Recent Videos */}
        <div className={styles.videosSection}>
          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionTitle}>Recent Dubbed Videos</h2>
            <div className={styles.sectionTitleGlow}></div>
          </div>
          
          <div className={styles.videosGrid}>
            {dubbedVideos.map((video) => (
              <div key={video.id} className={styles.videoCard}>
                <div className={styles.videoThumbnailContainer}>
                  <img
                    src={video.thumbnail}
                    alt={video.title}
                    className={styles.videoThumbnail}
                  />
                  <div className={styles.videoDuration}>
                    <Clock className={styles.durationIcon} />
                    {video.duration}
                  </div>
                  <div className={`${styles.videoStatus} ${
                    video.status === 'Completed' ? styles.statusCompleted : styles.statusProcessing
                  }`}>
                    {video.status}
                  </div>
                  <div className={styles.videoOverlay}>
                    <Play className={styles.playIcon} />
                  </div>
                </div>
                
                <div className={styles.videoInfo}>
                  <h3 className={styles.videoTitle}>{video.title}</h3>
                  <div className={styles.videoMeta}>
                    <div className={styles.languageInfo}>
                      <Languages className={styles.languageIcon} />
                      <span className={styles.languageText}>
                        {video.originalLang} → {video.dubbedLang}
                      </span>
                    </div>
                    <div className={styles.dateInfo}>
                      <Calendar className={styles.dateIcon} />
                      <span className={styles.dateText}>{video.date}</span>
                    </div>
                  </div>
                  
                  <div className={styles.videoActions}>
                    <button className={styles.playButton}>
                      <Play className={styles.actionIcon} />
                      Play
                    </button>
                    {video.status === 'Completed' && (
                      <button className={styles.downloadButton}>
                        <Download className={styles.actionIcon} />
                      </button>
                    )}
                    <button className={styles.previewButton}>
                      <Eye className={styles.actionIcon} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;