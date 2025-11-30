import { Search, Filter, Play, Download, Trash2, Edit, Calendar, Clock, Languages, Eye, Pause, Maximize, Volume2 } from 'lucide-react';
import { useState, useEffect, useRef } from 'react';
import styles from './VideoLibrary.module.css';
import Sidebar from './Sidebar';
import TopNavbar from './TopNavBar';


const VideoLibrary = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterLanguage, setFilterLanguage] = useState('all');
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [fullscreenWindow, setFullscreenWindow] = useState(null);
   const [activeTab, setActiveTab] = useState('dashboard');
const [isCollapsed, setIsCollapsed] = useState(false);

  const API_BASE_URL = 'http://localhost:5000/api';

  const languages = ['Hindi', 'Tamil', 'Telugu', 'Kannada', 'Malayalam', 'Bengali'];

  // Fetch videos on component mount
  useEffect(() => {
    fetchVideos();
    
    // Clean up any open fullscreen window when component unmounts
    return () => {
      if (fullscreenWindow && !fullscreenWindow.closed) {
        fullscreenWindow.close();
      }
    };
  }, []);

  const fetchVideos = async () => {
    try {
      setLoading(true);
      const response = await fetch(`${API_BASE_URL}/videos`);
      const result = await response.json();
      
      if (result.success) {
        // Filter only completed videos
        const completedVideos = result.data.filter(video => video.status === 'completed');
        
        // Format the data to match our component structure
        const formattedVideos = completedVideos.map(video => ({
          id: video._id,
          title: video.title,
          originalLang: "English", // You can add this to your schema if needed
          dubbedLang: video.targetLanguageName,
          duration: formatDuration(0), // You'll need to calculate this from the video file
          status: video.status,
          date: formatDate(video.createdAt),
          size: formatFileSize(video.fileSize),
          dubbedVideoPath: video.dubbedVideoPath,
          thumbnail: generateThumbnail(video.dubbedVideoPath) // You can implement thumbnail generation
        }));
        
        setVideos(formattedVideos);
      } else {
        setError('Failed to fetch videos');
      }
    } catch (err) {
      setError('Error fetching videos: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(1)) + ' ' + sizes[i];
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString();
  };

  const formatDuration = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const generateThumbnail = (videoPath) => {
    // Use the video itself as thumbnail by returning the video URL
    if (videoPath) {
      return `http://localhost:5000/${videoPath.replace(/\\/g, '/')}`;
    }
    return "https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=300&h=200&fit=crop";
  };

  const createFullscreenVideoPlayer = (video) => {
    const videoUrl = `http://localhost:5000/${video.dubbedVideoPath?.replace(/\\/g, '/')}`;
    
    // Create HTML content for the fullscreen video player
    const videoPlayerHTML = `
      <!DOCTYPE html>
      <html lang="en">
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>${video.title} - Video Player</title>
        <style>
          * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
          }
          
          body {
            background: #000;
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            overflow: hidden;
            height: 100vh;
            display: flex;
            flex-direction: column;
          }
          
          .video-container {
            flex: 1;
            position: relative;
            display: flex;
            align-items: center;
            justify-content: center;
            background: #000;
          }
          
          video {
            width: 100%;
            height: 100%;
            object-fit: contain;
          }
          
          .video-title {
            position: absolute;
            top: 20px;
            left: 20px;
            background: rgba(0, 0, 0, 0.8);
            color: white;
            padding: 15px 25px;
            border-radius: 25px;
            font-size: 18px;
            font-weight: 600;
            z-index: 1000;
            backdrop-filter: blur(10px);
          }
          
          .close-button {
            position: absolute;
            top: 20px;
            right: 20px;
            background: rgba(255, 255, 255, 0.2);
            border: none;
            border-radius: 50%;
            width: 50px;
            height: 50px;
            color: white;
            font-size: 24px;
            cursor: pointer;
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 1000;
            backdrop-filter: blur(10px);
            transition: all 0.3s ease;
          }
          
          .close-button:hover {
            background: rgba(255, 255, 255, 0.3);
            transform: scale(1.1);
          }
          
          .controls {
            position: fixed;
            bottom: 0;
            left: 0;
            right: 0;
            background: linear-gradient(transparent, rgba(0, 0, 0, 0.9));
            padding: 40px 30px 20px;
            transform: translateY(0);
            transition: opacity 0.3s ease;
            z-index: 1001;
            opacity: 0;
            pointer-events: none;
          }
          
          .video-container:hover .controls,
          .controls:hover {
            opacity: 1;
            pointer-events: all;
          }
          
          .progress-container {
            margin-bottom: 20px;
            position: relative;
            width: 100%;
          }
          
          .progress-bar {
            width: 100%;
            height: 8px;
            background: rgba(255, 255, 255, 0.3);
            border-radius: 4px;
            appearance: none;
            outline: none;
            cursor: pointer;
            -webkit-appearance: none;
          }
          
          .progress-bar::-webkit-slider-thumb {
            -webkit-appearance: none;
            appearance: none;
            width: 20px;
            height: 20px;
            background: #ff6b35;
            border-radius: 50%;
            cursor: pointer;
            transition: transform 0.2s ease;
            border: 2px solid white;
            box-shadow: 0 2px 6px rgba(0,0,0,0.3);
          }
          
          .progress-bar::-webkit-slider-thumb:hover {
            transform: scale(1.2);
          }
          
          .progress-bar::-moz-range-thumb {
            width: 20px;
            height: 20px;
            background: #ff6b35;
            border-radius: 50%;
            border: 2px solid white;
            cursor: pointer;
            box-shadow: 0 2px 6px rgba(0,0,0,0.3);
          }
          
          .controls-row {
            display: flex;
            align-items: center;
            justify-content: space-between;
            color: white;
            width: 100%;
            min-height: 60px;
          }
          
          .playback-controls {
            display: flex;
            align-items: center;
            gap: 20px;
            flex: 1;
          }
          
          .control-button {
            background: rgba(255, 255, 255, 0.15);
            border: none;
            color: white;
            cursor: pointer;
            padding: 15px;
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            transition: all 0.3s ease;
            backdrop-filter: blur(10px);
            min-width: 50px;
            min-height: 50px;
          }
          
          .control-button:hover {
            background: rgba(255, 255, 255, 0.25);
            transform: scale(1.05);
          }
          
          .time-display {
            display: flex;
            align-items: center;
            gap: 8px;
            font-size: 16px;
            font-weight: 500;
            min-width: 120px;
            color: white;
            text-shadow: 0 1px 2px rgba(0,0,0,0.8);
          }
          
          .volume-controls {
            display: flex;
            align-items: center;
            gap: 15px;
            flex: 1;
            justify-content: center;
          }
          
          .volume-slider {
            width: 120px;
            height: 6px;
            background: rgba(255, 255, 255, 0.3);
            border-radius: 3px;
            appearance: none;
            outline: none;
            cursor: pointer;
            -webkit-appearance: none;
          }
          
          .volume-slider::-webkit-slider-thumb {
            -webkit-appearance: none;
            appearance: none;
            width: 18px;
            height: 18px;
            background: #ff6b35;
            border-radius: 50%;
            cursor: pointer;
            border: 2px solid white;
            box-shadow: 0 2px 4px rgba(0,0,0,0.3);
          }
          
          .volume-slider::-moz-range-thumb {
            width: 18px;
            height: 18px;
            background: #ff6b35;
            border-radius: 50%;
            border: 2px solid white;
            cursor: pointer;
            box-shadow: 0 2px 4px rgba(0,0,0,0.3);
          }
          
          .fullscreen-controls {
            display: flex;
            align-items: center;
            flex: 1;
            justify-content: flex-end;
          }
          
          .play-overlay {
            position: absolute;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            background: rgba(0, 0, 0, 0.7);
            border-radius: 50%;
            padding: 25px;
            cursor: pointer;
            transition: all 0.3s ease;
            backdrop-filter: blur(10px);
          }
          
          .play-overlay:hover {
            background: rgba(0, 0, 0, 0.8);
            transform: translate(-50%, -50%) scale(1.1);
          }
          
          .play-overlay.hidden {
            opacity: 0;
            pointer-events: none;
          }
          
          .loading {
            position: absolute;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            color: white;
            font-size: 18px;
          }
        </style>
      </head>
      <body>
        <div class="video-container">
          <div class="video-title">${video.title}</div>
          
          <button class="close-button" onclick="window.close()">×</button>
          
          <video id="videoPlayer" preload="metadata">
            <source src="${videoUrl}" type="video/mp4">
            Your browser does not support the video tag.
          </video>
          
          <div class="play-overlay" id="playOverlay">
            <svg width="60" height="60" viewBox="0 0 24 24" fill="white">
              <path d="M8 5v14l11-7z"/>
            </svg>
          </div>
          
          <div class="loading" id="loading">Loading video...</div>
          
          <div class="controls" id="controls">
            <div class="progress-container">
              <input type="range" class="progress-bar" id="progressBar" min="0" max="100" value="0">
            </div>
            
            <div class="controls-row">
              <div class="playback-controls">
                <button class="control-button" id="playPauseBtn">
                  <svg id="playIcon" width="24" height="24" viewBox="0 0 24 24" fill="white">
                    <path d="M8 5v14l11-7z"/>
                  </svg>
                  <svg id="pauseIcon" width="24" height="24" viewBox="0 0 24 24" fill="white" style="display: none;">
                    <path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/>
                  </svg>
                </button>
                
                <div class="time-display">
                  <span id="currentTime">0:00</span>
                  <span>/</span>
                  <span id="totalTime">0:00</span>
                </div>
              </div>
              
              <div class="volume-controls">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="white">
                  <path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z"/>
                </svg>
                <input type="range" class="volume-slider" id="volumeSlider" min="0" max="100" value="100">
              </div>
              
              <div class="fullscreen-controls">
                <button class="control-button" id="fullscreenBtn">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="white">
                    <path d="M7 14H5v5h5v-2H7v-3zm-2-4h2V7h3V5H5v5zm12 7h-3v2h5v-5h-2v3zM14 5v2h3v3h2V5h-5z"/>
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </div>
        
        <script>
          const video = document.getElementById('videoPlayer');
          const playOverlay = document.getElementById('playOverlay');
          const loading = document.getElementById('loading');
          const playPauseBtn = document.getElementById('playPauseBtn');
          const playIcon = document.getElementById('playIcon');
          const pauseIcon = document.getElementById('pauseIcon');
          const progressBar = document.getElementById('progressBar');
          const currentTimeSpan = document.getElementById('currentTime');
          const totalTimeSpan = document.getElementById('totalTime');
          const volumeSlider = document.getElementById('volumeSlider');
          const fullscreenBtn = document.getElementById('fullscreenBtn');
          
          let isPlaying = false;
          
          function formatTime(seconds) {
            if (isNaN(seconds)) return '0:00';
            const mins = Math.floor(seconds / 60);
            const secs = Math.floor(seconds % 60);
            return mins + ':' + secs.toString().padStart(2, '0');
          }
          
          function togglePlayPause() {
            if (isPlaying) {
              video.pause();
            } else {
              video.play().catch(console.error);
            }
          }
          
          function updatePlayIcon() {
            if (isPlaying) {
              playIcon.style.display = 'none';
              pauseIcon.style.display = 'block';
              playOverlay.classList.add('hidden');
            } else {
              playIcon.style.display = 'block';
              pauseIcon.style.display = 'none';
              playOverlay.classList.remove('hidden');
            }
          }
          
          // Video event listeners
          video.addEventListener('loadstart', () => {
            loading.style.display = 'block';
          });
          
          video.addEventListener('canplay', () => {
            loading.style.display = 'none';
          });
          
          video.addEventListener('loadedmetadata', () => {
            totalTimeSpan.textContent = formatTime(video.duration);
          });
          
          video.addEventListener('timeupdate', () => {
            if (video.duration) {
              const progress = (video.currentTime / video.duration) * 100;
              progressBar.value = progress;
              currentTimeSpan.textContent = formatTime(video.currentTime);
            }
          });
          
          video.addEventListener('play', () => {
            isPlaying = true;
            updatePlayIcon();
          });
          
          video.addEventListener('pause', () => {
            isPlaying = false;
            updatePlayIcon();
          });
          
          video.addEventListener('ended', () => {
            isPlaying = false;
            updatePlayIcon();
          });
          
          video.addEventListener('error', (e) => {
            loading.textContent = 'Error loading video';
            console.error('Video error:', e);
          });
          
          // Control event listeners
          playOverlay.addEventListener('click', togglePlayPause);
          playPauseBtn.addEventListener('click', togglePlayPause);
          
          progressBar.addEventListener('input', (e) => {
            if (video.duration) {
              const newTime = (e.target.value / 100) * video.duration;
              video.currentTime = newTime;
            }
          });
          
          volumeSlider.addEventListener('input', (e) => {
            video.volume = e.target.value / 100;
          });
          
          fullscreenBtn.addEventListener('click', () => {
            if (document.fullscreenElement) {
              document.exitFullscreen();
            } else {
              document.documentElement.requestFullscreen().catch(console.error);
            }
          });
          
          // Keyboard shortcuts
          document.addEventListener('keydown', (e) => {
            if (e.code === 'Space') {
              e.preventDefault();
              togglePlayPause();
            } else if (e.code === 'Escape') {
              window.close();
            } else if (e.code === 'ArrowLeft') {
              e.preventDefault();
              video.currentTime = Math.max(0, video.currentTime - 10);
            } else if (e.code === 'ArrowRight') {
              e.preventDefault();
              video.currentTime = Math.min(video.duration, video.currentTime + 10);
            }
          });
          
          // Auto-hide cursor
          let cursorTimeout;
          document.addEventListener('mousemove', () => {
            document.body.style.cursor = 'default';
            clearTimeout(cursorTimeout);
            cursorTimeout = setTimeout(() => {
              document.body.style.cursor = 'none';
            }, 3000);
          });
        </script>
      </body>
      </html>
    `;
    
    return videoPlayerHTML;
  };

  const filteredVideos = videos.filter(video => {
    const matchesSearch = video.title.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesLanguage = filterLanguage === 'all' || video.dubbedLang === filterLanguage;
    return matchesSearch && matchesLanguage;
  });

  // Video player functions - Modified to open fullscreen window instead of modal
  const playVideo = (video) => {
    // Close any existing fullscreen window
    if (fullscreenWindow && !fullscreenWindow.closed) {
      fullscreenWindow.close();
    }
    
    // Create new fullscreen window
    const windowFeatures = 'fullscreen=yes,menubar=no,toolbar=no,location=no,status=no,scrollbars=no,resizable=yes';
    const newWindow = window.open('about:blank', '_blank', windowFeatures);
    
    if (newWindow) {
      // Write the video player HTML to the new window
      const videoPlayerHTML = createFullscreenVideoPlayer(video);
      newWindow.document.write(videoPlayerHTML);
      newWindow.document.close();
      
      // Store reference to the window
      setFullscreenWindow(newWindow);
      
      // Handle window close
      newWindow.addEventListener('beforeunload', () => {
        setFullscreenWindow(null);
      });
    } else {
      setError('Failed to open video player. Please allow popups for this site.');
    }
  };

  const downloadVideo = async (video) => {
    try {
      const response = await fetch(`${API_BASE_URL}/videos/${video.id}/download`);
      if (response.ok) {
        const blob = await response.blob();
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `dubbed_${video.title}`;
        document.body.appendChild(a);
        a.click();
        window.URL.revokeObjectURL(url);
        document.body.removeChild(a);
      } else {
        setError('Download failed');
      }
    } catch (err) {
      setError(`Download failed: ${err.message}`);
    }
  };

  const deleteVideo = async (videoId) => {
    if (!window.confirm('Are you sure you want to delete this video? This action cannot be undone.')) {
      return;
    }
    
    try {
      console.log(`Deleting video: ${videoId}`);
      setError(''); // Clear any previous errors
      
      const response = await fetch(`${API_BASE_URL}/videos/${videoId}`, {
        method: 'DELETE'
      });
      
      if (response.ok) {
        // Remove video from local state
        setVideos(prevVideos => prevVideos.filter(v => v.id !== videoId));
        console.log('Video deleted successfully');
      } else {
        const errorData = await response.text();
        console.error('Delete failed:', errorData);
        setError(`Delete failed: ${response.status} ${response.statusText}`);
      }
    } catch (err) {
      console.error('Delete error:', err);
      setError(`Delete failed: ${err.message}`);
    }
  };

  if (loading) {
    return (
      <div className={styles.container}>
        <div className={styles.backgroundOverlay}>
          <div className={styles.bgCircle1}></div>
          <div className={styles.bgCircle2}></div>
          <div className={styles.bgCircle3}></div>
        </div>
        <div className={styles.loadingContainer}>
          <div className={styles.loadingSpinner}></div>
          <div className={styles.loadingText}>Loading your videos...</div>
        </div>
      </div>
    );
  }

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
          <div className={styles.headerContent}>
            <h1 className={styles.title}>Video Library</h1>
            <p className={styles.subtitle}>Manage and organize your dubbed video content</p>
          </div>
          <div className={styles.videoCount}>
            <span className={styles.countNumber}>{filteredVideos.length}</span>
            <span className={styles.countLabel}>Videos</span>
          </div>
        </div>

        {/* Error Display */}
        {error && (
          <div className={styles.errorContainer}>
            <span className={styles.errorText}>{error}</span>
          </div>
        )}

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
            {filteredVideos.map((video) => (
              <div key={video.id} className={styles.videoCard}>
                <div className={styles.videoCardGlow}></div>
                
                {/* Thumbnail */}
                <div className={styles.videoThumbnailContainer}>
                  <video
                    className={styles.videoThumbnail}
                    src={`http://localhost:5000/${video.dubbedVideoPath?.replace(/\\/g, '/')}`}
                    muted
                    preload="metadata"
                    onLoadedMetadata={(e) => {
                      // Set video to show first frame
                      e.target.currentTime = 1;
                    }}
                    onClick={(e) => e.preventDefault()} // Prevent thumbnail video from playing
                    onPlay={(e) => {
                      e.target.pause(); // Force pause if someone tries to play thumbnail
                    }}
                  />
                  
                  {/* Duration Badge */}
                  <div className={styles.videoDuration}>
                    <Clock className={styles.durationIcon} />
                    {video.duration}
                  </div>
                  
                  {/* Status Badge */}
                  <div className={`${styles.videoStatus} ${styles.statusCompleted}`}>
                    Completed
                  </div>
                  
                  {/* Play Overlay */}
                  <div className={styles.videoOverlay} onClick={() => playVideo(video)}>
                    <Play className={styles.playIcon} />
                  </div>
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
                    <button 
                      className={styles.playButton}
                      onClick={(e) => {
                        e.stopPropagation();
                        playVideo(video);
                      }}
                    >
                      <Play className={styles.actionIcon} />
                      Play
                    </button>
                    <button 
                      className={styles.downloadButton}
                      onClick={(e) => {
                        e.stopPropagation();
                        downloadVideo(video);
                      }}
                    >
                      <Download className={styles.actionIcon} />
                    </button>
                    <button 
                      className={styles.previewButton}
                      onClick={(e) => {
                        e.stopPropagation();
                        playVideo(video);
                      }}
                    >
                      <Eye className={styles.actionIcon} />
                    </button>
                    <button 
                      className={styles.editButton}
                      onClick={(e) => {
                        e.stopPropagation();
                        // Add edit functionality here
                        console.log('Edit video:', video.id);
                      }}
                    >
                      <Edit className={styles.actionIcon} />
                    </button>
                    <button 
                      className={styles.deleteButton}
                      onClick={(e) => {
                        e.stopPropagation();
                        deleteVideo(video.id);
                      }}
                    >
                      <Trash2 className={styles.actionIcon} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Empty State */}
          {filteredVideos.length === 0 && !loading && (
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

      {/* Note: Video Player Modal has been removed and replaced with fullscreen window functionality */}
    </div>
  );
};

export default VideoLibrary;