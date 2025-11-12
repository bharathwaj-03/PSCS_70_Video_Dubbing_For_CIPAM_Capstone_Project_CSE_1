
import { Search, Filter, Play, Download, Trash2, Edit, Calendar, Clock, Languages, Eye } from 'lucide-react';
import { useState } from 'react';
import styles from './VideoLibrary.module.css';

const VideoLibrary = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [filterLanguage, setFilterLanguage] = useState('all');

  const videos = [
    {
      id: 1,
      title: "Marketing Presentation Q4 2024",
      originalLang: "English",
      dubbedLang: "Hindi",
      duration: "5:23",
      status: "Completed",
      date: "2025-08-28",
      size: "45.2 MB",
      thumbnail: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=300&h=200&fit=crop"
    },
    {
      id: 2,
      title: "Product Demo - New Features",
      originalLang: "English",
      dubbedLang: "Tamil",
      duration: "3:45",
      status: "Processing",
      date: "2025-08-29",
      size: "28.7 MB",
      thumbnail: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=300&h=200&fit=crop"
    },
    {
      id: 3,
      title: "Tutorial Series Episode 1",
      originalLang: "English",
      dubbedLang: "Telugu",
      duration: "8:12",
      status: "Completed",
      date: "2025-08-27",
      size: "67.1 MB",
      thumbnail: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=300&h=200&fit=crop"
    },
    {
      id: 4,
      title: "Company Overview 2025",
      originalLang: "English",
      dubbedLang: "Kannada",
      duration: "4:56",
      status: "Completed",
      date: "2025-08-26",
      size: "38.9 MB",
      thumbnail: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=300&h=200&fit=crop"
    },
    {
      id: 5,
      title: "Training Module - Safety",
      originalLang: "English",
      dubbedLang: "Malayalam",
      duration: "6:34",
      status: "Failed",
      date: "2025-08-25",
      size: "0 MB",
      thumbnail: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=300&h=200&fit=crop"
    },
    {
      id: 6,
      title: "Customer Success Stories",
      originalLang: "English",
      dubbedLang: "Bengali",
      duration: "7:45",
      status: "Completed",
      date: "2025-08-24",
      size: "52.3 MB",
      thumbnail: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=300&h=200&fit=crop"
    }
  ];

  const languages = ['Hindi', 'Tamil', 'Telugu', 'Kannada', 'Malayalam', 'Bengali'];
  const statuses = ['Completed', 'Processing', 'Failed'];

  const filteredVideos = videos.filter(video => {
    const matchesSearch = video.title.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === 'all' || video.status === filterStatus;
    const matchesLanguage = filterLanguage === 'all' || video.dubbedLang === filterLanguage;
    return matchesSearch && matchesStatus && matchesLanguage;
  });

  const getStatusInfo = (status) => {
    switch (status) {
      case 'Completed': 
        return { 
          className: styles.statusCompleted,
          text: 'Completed'
        };
      case 'Processing': 
        return { 
          className: styles.statusProcessing,
          text: 'Processing'
        };
      case 'Failed': 
        return { 
          className: styles.statusFailed,
          text: 'Failed'
        };
      default: 
        return { 
          className: styles.statusDefault,
          text: status
        };
    }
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
          <div className={styles.headerContent}>
            <h1 className={styles.title}>Video Library</h1>
            <p className={styles.subtitle}>Manage and organize your dubbed video content</p>
          </div>
          <div className={styles.videoCount}>
            <span className={styles.countNumber}>{filteredVideos.length}</span>
            <span className={styles.countLabel}>Videos</span>
          </div>
        </div>

        {/* Search and Filters */}
        <div className={styles.filtersSection}>
          <div className={styles.filtersContainer}>
            {/* Search */}
            <div className={styles.searchContainer}>
              <div className={styles.searchInputWrapper}>
                <Search className={styles.searchIcon} />
                <input
                  type="text"
                  placeholder="Search videos..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className={styles.searchInput}
                />
              </div>
            </div>

            {/* Filters */}
            <div className={styles.filterGroup}>
              <div className={styles.filterContainer}>
                <Filter className={styles.filterIcon} />
                <select
                  value={filterStatus}
                  onChange={(e) => setFilterStatus(e.target.value)}
                  className={styles.filterSelect}
                >
                  <option value="all">All Status</option>
                  {statuses.map(status => (
                    <option key={status} value={status}>{status}</option>
                  ))}
                </select>
              </div>

              <div className={styles.filterContainer}>
                <Languages className={styles.filterIcon} />
                <select
                  value={filterLanguage}
                  onChange={(e) => setFilterLanguage(e.target.value)}
                  className={styles.filterSelect}
                >
                  <option value="all">All Languages</option>
                  {languages.map(lang => (
                    <option key={lang} value={lang}>{lang}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>
        </div>

        {/* Videos Grid */}
        <div className={styles.videosSection}>
          <div className={styles.sectionHeader}>
            <div className={styles.sectionTitleGlow}></div>
            <h2 className={styles.sectionTitle}>Your Videos</h2>
          </div>
          
          <div className={styles.videosGrid}>
            {filteredVideos.map((video) => {
              const statusInfo = getStatusInfo(video.status);
              return (
                <div key={video.id} className={styles.videoCard}>
                  <div className={styles.videoCardGlow}></div>
                  
                  {/* Thumbnail */}
                  <div className={styles.videoThumbnailContainer}>
                    <img
                      src={video.thumbnail}
                      alt={video.title}
                      className={styles.videoThumbnail}
                    />
                    
                    {/* Duration Badge */}
                    <div className={styles.videoDuration}>
                      <Clock className={styles.durationIcon} />
                      {video.duration}
                    </div>
                    
                    {/* Status Badge */}
                    <div className={`${styles.videoStatus} ${statusInfo.className}`}>
                      {statusInfo.text}
                    </div>
                    
                    {/* Play Overlay */}
                    {video.status === 'Completed' && (
                      <div className={styles.videoOverlay}>
                        <Play className={styles.playIcon} />
                      </div>
                    )}
                  </div>
                  
                  {/* Video Info */}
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
                        <span className={styles.sizeText}>• {video.size}</span>
                      </div>
                    </div>

                    {/* Actions */}
                    <div className={styles.videoActions}>
                      {video.status === 'Completed' && (
                        <>
                          <button className={styles.playButton}>
                            <Play className={styles.actionIcon} />
                            Play
                          </button>
                          <button className={styles.downloadButton}>
                            <Download className={styles.actionIcon} />
                          </button>
                          <button className={styles.previewButton}>
                            <Eye className={styles.actionIcon} />
                          </button>
                        </>
                      )}
                      
                      {video.status === 'Processing' && (
                        <button className={styles.processingButton}>
                          <div className={styles.processingSpinner}></div>
                          Processing...
                        </button>
                      )}
                      
                      {video.status === 'Failed' && (
                        <button className={styles.retryButton}>
                          <Play className={styles.actionIcon} />
                          Retry
                        </button>
                      )}
                      
                      <button className={styles.editButton}>
                        <Edit className={styles.actionIcon} />
                      </button>
                      <button className={styles.deleteButton}>
                        <Trash2 className={styles.actionIcon} />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Empty State */}
          {filteredVideos.length === 0 && (
            <div className={styles.emptyState}>
              <div className={styles.emptyStateIcon}>
                <Search size={48} />
              </div>
              <div className={styles.emptyStateTitle}>No videos found</div>
              <div className={styles.emptyStateSubtitle}>
                Try adjusting your search terms or filters
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default VideoLibrary;