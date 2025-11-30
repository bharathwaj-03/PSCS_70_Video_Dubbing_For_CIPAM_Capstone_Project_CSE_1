"use client"

import { Play, Download, Calendar, Clock, Eye, BarChart3, Video, Languages, Zap } from 'lucide-react';
import { useEffect, useState } from "react";
import Sidebar from './Sidebar';
import TopNavbar from './TopNavBar';
import styles from './DashboardLayout.module.css';


const API_BASE_URL = "http://localhost:5000/api";

const Dashboard = ({ user, handleLogout }) => {

  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [fullscreenWindow, setFullscreenWindow] = useState(null);
  const [activeTab, setActiveTab] = useState('dashboard');
const [isCollapsed, setIsCollapsed] = useState(false);



  const languages = ["Hindi", "Tamil", "Telugu", "Kannada", "Malayalam", "Bengali","Gujarati"];

  useEffect(() => {
    fetchVideos();
    
 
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

      if (!result.success) return;

      const completedVideos = result.data;

      const formatted = completedVideos.map((video) => ({
        id: video._id,
        title: video.title,
        originalLang: "English",
        dubbedLang: video.targetLanguageName,
        duration: formatDuration(0),
        status: video.status === "completed" ? "Completed" : "Processing",
        date: formatDate(video.createdAt),
        dubbedVideoPath: video.dubbedVideoPath,
        thumbnail: generateThumbnail(video.dubbedVideoPath)
      }));

      setVideos(formatted);
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateStr) => new Date(dateStr).toLocaleDateString();
  const formatDuration = (sec) => `${Math.floor(sec / 60)}:${(sec % 60).toString().padStart(2, "0")}`;

  const generateThumbnail = (path) => {
    if (!path) return "https://placehold.co/600x400?text=No+Thumbnail";
    return `http://localhost:5000/${path.replace(/\\/g, '/')}`;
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
      console.error('Failed to open video player. Please allow popups for this site.');
    }
  };

  // ---------- STAT COUNT ----------
  const stats = [
    { label: "Total Videos", value: videos.length, icon: Video },
    { label: "Processing", value: videos.filter(v => v.status === "Processing").length, icon: Clock },
    { label: "Completed", value: videos.filter(v => v.status === "Completed").length, icon: BarChart3 },
    // { label: "Hours Saved", value: (videos.length * 2).toString(), icon: Zap }
  ];

  // Grouping videos by their languages
  const videosByLanguage = languages.reduce((acc, lang) => {
    acc[lang] = videos.filter(v => v.dubbedLang === lang);
    return acc;
  }, {});

  return (
    
    <div className={styles.container}>
    <Sidebar
  activeTab={activeTab}
  setActiveTab={setActiveTab}
  isCollapsed={isCollapsed}
  setIsCollapsed={setIsCollapsed}
/>

     <TopNavbar user={user} onLogout={handleLogout} />

      {/* Header */}
      <div className={styles.header}>
        <h1 className={styles.title}>Dashboard</h1>
        <p className={styles.subtitle}>Track your video dubbing progress</p>
      </div>

      {/* Stats */}
      <div className={styles.statsGrid}>
        {stats.map((stat, idx) => {
          const Icon = stat.icon;
          return (
            <div key={idx} className={`${styles.statCard} ${styles[`statCard${idx+1}`]}`}>
              <div className={styles.statCardInner}>
                <div className={styles.statIconContainer}><Icon /></div>
                <div>
                  <div className={styles.statValue}>{stat.value}</div>
                  <div className={styles.statLabel}>{stat.label}</div>
                </div>
              </div>
              <div className={styles.statCardGlow}></div>
            </div>
          );
        })}
      </div>

      {/* Language-Wise Videos */}
      <div className={styles.videosSection}>
        <h2 className={styles.sectionTitle}>Your Dubbed Videos</h2>

        {loading && <p className={styles.loadingText}>Loading...</p>}

        {!loading && videos.length === 0 && (
          <p className={styles.emptyText}>No videos found.</p>
        )}

        {!loading &&
          languages.map(lang => (
            videosByLanguage[lang]?.length > 0 && (
              <div key={lang} className={styles.languageGroup}>
                <h3 className={styles.h3}>{lang}</h3>

                <div className={styles.videosGrid}>
                  {videosByLanguage[lang].map(video => (
                    <div key={video.id} className={styles.videoCard}>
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
                          onClick={(e) => e.preventDefault()}
                          onPlay={(e) => {
                            e.target.pause();
                          }}
                        />
                        <div className={styles.videoDuration}><Clock />{video.duration}</div>
                        <div className={`${styles.videoStatus} ${video.status === "Completed" ? styles.statusCompleted : styles.statusProcessing}`}>
                          {video.status}
                        </div>
                        
                        {/* Play Overlay */}
                        <div className={styles.videoOverlay} onClick={() => playVideo(video)}>
                          <Play className={styles.playIcon} />
                        </div>
                      </div>

                      <div className={styles.videoInfo}>
                        <h3 className={styles.videoTitle}>{video.title}</h3>

                        <div className={styles.videoMeta}>
                          <div className={styles.languageInfo}>
                            <Languages /><span>{video.originalLang} → {lang}</span>
                          </div>
                          <div className={styles.dateInfo}><Calendar /><span>{video.date}</span></div>
                        </div>

                        <div className={styles.videoActions}>
                          <button 
                            className={styles.playButton}
                            onClick={() => playVideo(video)}
                          >
                            <Play /> Play
                          </button>

                          {video.status === "Completed" && (
                            <a
                              href={`http://localhost:5000/${video.dubbedVideoPath.replace(/\\/g, '/')}`}
                              download
                              className={styles.downloadButton}
                            >
                              <Download />
                            </a>
                          )}

                          <button 
                            className={styles.previewButton}
                            onClick={() => playVideo(video)}
                          >
                            <Eye />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )
          ))
        }

      </div>
    </div>
  );
};

export default Dashboard;