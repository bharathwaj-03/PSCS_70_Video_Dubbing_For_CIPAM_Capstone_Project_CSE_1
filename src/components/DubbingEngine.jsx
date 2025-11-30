import { useState, useRef, useEffect } from 'react';
import { Upload, Play, Download, Languages, FileVideo, X, CheckCircle, Clock, Sparkles, AlertCircle } from 'lucide-react';
import styles from './DubbingEngine.module.css';
import Sidebar from './Sidebar';
import TopNavbar from './TopNavBar';




const DubbingEngine = () => {
  const [selectedFile, setSelectedFile] = useState(null);
  const [selectedLanguage, setSelectedLanguage] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [progress, setProgress] = useState(0);
  const [isCompleted, setIsCompleted] = useState(false);
  const [videoId, setVideoId] = useState(null);
  const [processingStage, setProcessingStage] = useState('');
  const [error, setError] = useState('');
  const [dubbedVideoPath, setDubbedVideoPath] = useState('');
  const fileInputRef = useRef(null);
  const pollingIntervalRef = useRef(null);
    const [activeTab, setActiveTab] = useState('dashboard');
  const [isCollapsed, setIsCollapsed] = useState(false);

  // API base URL - adjust this to match your backend
  const API_BASE_URL = 'http://localhost:5000/api';

  const languages = [
    { code: 'hi', name: 'Hindi', flag: '🇮🇳' },
    { code: 'ta', name: 'Tamil', flag: '🇮🇳' },
    { code: 'te', name: 'Telugu', flag: '🇮🇳' },
    { code: 'kn', name: 'Kannada', flag: '🇮🇳' },
    { code: 'ml', name: 'Malayalam', flag: '🇮🇳' },
    { code: 'gu', name: 'Gujarati', flag: '🇮🇳' },
    { code: 'mr', name: 'Marathi', flag: '🇮🇳' },
    { code: 'bn', name: 'Bengali', flag: '🇮🇳' },
  ];

  // Block navigation when processing
  useEffect(() => {
    const handleBeforeUnload = (e) => {
      if (isProcessing) {
        e.preventDefault();
        e.returnValue = 'Dubbing process is ongoing. Are you sure you want to leave?';
        return 'Dubbing process is ongoing. Are you sure you want to leave?';
      }
    };

    const handlePopState = (e) => {
      if (isProcessing) {
        const confirmLeave = window.confirm('Dubbing process is ongoing. Are you sure you want to leave? The process will continue in the background.');
        if (!confirmLeave) {
          window.history.pushState(null, '', window.location.pathname);
        }
      }
    };

    // Add event listeners
    window.addEventListener('beforeunload', handleBeforeUnload);
    window.addEventListener('popstate', handlePopState);

    // Block all navigation links when processing
    const blockNavigationLinks = () => {
      const allLinks = document.querySelectorAll('a, button[onclick], [data-navigation]');
      allLinks.forEach(link => {
        if (isProcessing && !link.hasAttribute('data-dubbing-allowed')) {
          link.style.pointerEvents = 'none';
          link.style.opacity = '0.5';
          link.style.position = 'relative';
          
          // Add tooltip
          link.setAttribute('title', 'Dubbing process ongoing...');
          
          // Add overlay for better UX
          if (!link.querySelector('.processing-overlay')) {
            const overlay = document.createElement('div');
            overlay.className = 'processing-overlay';
            overlay.style.cssText = `
              position: absolute;
              top: 0;
              left: 0;
              right: 0;
              bottom: 0;
              background: rgba(0, 0, 0, 0.1);
              cursor: not-allowed;
              z-index: 1000;
            `;
            link.appendChild(overlay);
          }
        } else if (!isProcessing) {
          link.style.pointerEvents = '';
          link.style.opacity = '';
          link.removeAttribute('title');
          
          // Remove overlay
          const overlay = link.querySelector('.processing-overlay');
          if (overlay) {
            overlay.remove();
          }
        }
      });
    };

    blockNavigationLinks();

    // Cleanup
    return () => {
      window.removeEventListener('beforeunload', handleBeforeUnload);
      window.removeEventListener('popstate', handlePopState);
      
      // Restore all links
      const allLinks = document.querySelectorAll('a, button[onclick], [data-navigation]');
      allLinks.forEach(link => {
        link.style.pointerEvents = '';
        link.style.opacity = '';
        link.removeAttribute('title');
        const overlay = link.querySelector('.processing-overlay');
        if (overlay) {
          overlay.remove();
        }
      });
    };
  }, [isProcessing]);

  // Cleanup polling on unmount
  useEffect(() => {
    return () => {
      if (pollingIntervalRef.current) {
        clearInterval(pollingIntervalRef.current);
      }
    };
  }, []);

  const handleFileSelect = (event) => {
    const file = event.target.files[0];
    if (file && file.type.startsWith('video/')) {
      setSelectedFile(file);
      setIsCompleted(false);
      setError('');
      setVideoId(null);
      setProgress(0);
      setProcessingStage('');
    }
  };

  const handleDragOver = (e) => {
    e.preventDefault();
  };

  const handleDrop = (e) => {
    e.preventDefault();
    const file = e.dataTransfer.files[0];
    if (file && file.type.startsWith('video/')) {
      setSelectedFile(file);
      setIsCompleted(false);
      setError('');
      setVideoId(null);
      setProgress(0);
      setProcessingStage('');
    }
  };

  const removeFile = () => {
    setSelectedFile(null);
    setIsCompleted(false);
    setError('');
    setVideoId(null);
    setProgress(0);
    setProcessingStage('');
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
    // Clear any existing polling
    if (pollingIntervalRef.current) {
      clearInterval(pollingIntervalRef.current);
      pollingIntervalRef.current = null;
    }
  };

  const uploadVideo = async () => {
    if (!selectedFile || !selectedLanguage) return;

    const formData = new FormData();
    formData.append('video', selectedFile);
    formData.append('targetLanguage', selectedLanguage);
    formData.append('targetLanguageName', getSelectedLanguageName());

    try {
      setIsProcessing(true);
      setError('');
      setProgress(0);
      setProcessingStage('Uploading video...');

      const response = await fetch(`${API_BASE_URL}/videos/upload`, {
        method: 'POST',
        body: formData,
      });

      const result = await response.json();

      if (result.success) {
        setVideoId(result.videoId);
        setProcessingStage('Video uploaded, starting processing...');
        startPollingStatus(result.videoId);
      } else {
        throw new Error(result.message || 'Upload failed');
      }
    } catch (err) {
      setError(`Upload failed: ${err.message}`);
      setIsProcessing(false);
      setProgress(0);
      setProcessingStage('');
    }
  };

  const startPollingStatus = (videoId) => {
    // Clear any existing polling
    if (pollingIntervalRef.current) {
      clearInterval(pollingIntervalRef.current);
    }

    // Start polling every 2 seconds
    pollingIntervalRef.current = setInterval(async () => {
      try {
        const response = await fetch(`${API_BASE_URL}/videos/${videoId}/status`);
        const result = await response.json();

        if (result.success) {
          const video = result.data;
          setProgress(video.progress || 0);
          setProcessingStage(video.processingStage || '');

          if (video.status === 'completed') {
            setIsCompleted(true);
            setIsProcessing(false);
            setDubbedVideoPath(video.dubbedVideoPath);
            clearInterval(pollingIntervalRef.current);
            pollingIntervalRef.current = null;
          } else if (video.status === 'failed') {
            setError(video.errorMessage || 'Processing failed');
            setIsProcessing(false);
            clearInterval(pollingIntervalRef.current);
            pollingIntervalRef.current = null;
          }
        }
      } catch (err) {
        console.error('Error polling status:', err);
        // Don't stop polling for network errors, just log them
      }
    }, 2000);
  };

  const downloadVideo = async () => {
    if (!videoId) return;

    try {
      const response = await fetch(`${API_BASE_URL}/videos/${videoId}/download`);
      if (response.ok) {
        // Create blob and download
        const blob = await response.blob();
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `dubbed_${selectedFile.name}`;
        document.body.appendChild(a);
        a.click();
        window.URL.revokeObjectURL(url);
        document.body.removeChild(a);
      } else {
        throw new Error('Download failed');
      }
    } catch (err) {
      setError(`Download failed: ${err.message}`);
    }
  };

  const previewVideo = () => {
    if (!dubbedVideoPath) return;
    
    // Open the video in a new tab for preview
    window.open(`http://localhost:5000/${dubbedVideoPath.replace(/\\/g, '/')}`, '_blank');
  };

  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const getSelectedLanguageName = () => {
    const lang = languages.find(l => l.code === selectedLanguage);
    return lang ? lang.name : '';
  };

  return (
    <div className={styles.container}>
      {/* Processing Notification Banner */}

          <Sidebar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        isCollapsed={isCollapsed}
        setIsCollapsed={setIsCollapsed}
      />
      
           <TopNavbar />
   

      {/* Animated Background */}
      <div className={styles.backgroundOverlay}>
        <div className={styles.bgCircle1}></div>
        <div className={styles.bgCircle2}></div>
        <div className={styles.bgCircle3}></div>
      </div>

      <div className={styles.content} style={{ marginTop: isProcessing ? '50px' : '0' }}>
        {/* Header */}
        <div className={styles.header}>
          <h1 className={styles.title}>
            <Sparkles className={styles.titleIcon} />
            AI Dubbing Engine
          </h1>
          <p className={styles.subtitle}>
            Transform your videos with intelligent voice dubbing in multiple languages
          </p>
        </div>

        {/* Error Display */}
        {error && (
          <div className={styles.errorContainer}>
            <AlertCircle className={styles.errorIcon} />
            <span className={styles.errorText}>{error}</span>
          </div>
        )}

        {/* Upload Section */}
        <div className={styles.section}>
          <div className={styles.sectionHeader}>
            <div className={styles.sectionTitleGlow}></div>
            <h2 className={styles.sectionTitle}>
              <Upload className={styles.sectionIcon} />
              Upload Your Video
            </h2>
          </div>
          
          <div className={styles.sectionContent}>
            {!selectedFile ? (
              <div
                onDragOver={handleDragOver}
                onDrop={handleDrop}
                className={styles.uploadZone}
                onClick={() => fileInputRef.current?.click()}
              >
                <div className={styles.uploadContent}>
                  <div className={styles.uploadIconContainer}>
                    <FileVideo className={styles.uploadIcon} />
                  </div>
                  <h3 className={styles.uploadTitle}>Drop your video here</h3>
                  <p className={styles.uploadSubtitle}>or click to browse files</p>
                  <div className={styles.uploadFormats}>
                    <span className={styles.formatTag}>MP4</span>
                    <span className={styles.formatTag}>MOV</span>
                    <span className={styles.formatTag}>AVI</span>
                  </div>
                  <p className={styles.uploadLimit}>Max 500MB</p>
                </div>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="video/*"
                  onChange={handleFileSelect}
                  className={styles.hiddenInput}
                />
              </div>
            ) : (
              <div className={styles.filePreview}>
                <div className={styles.fileInfo}>
                  <div className={styles.fileIconContainer}>
                    <FileVideo className={styles.fileIcon} />
                  </div>
                  <div className={styles.fileDetails}>
                    <h4 className={styles.fileName}>{selectedFile.name}</h4>
                    <p className={styles.fileSize}>{formatFileSize(selectedFile.size)}</p>
                    <div className={styles.fileStatus}>
                      <CheckCircle className={styles.statusIcon} />
                      Ready for processing
                    </div>
                  </div>
                </div>
                <button onClick={removeFile} className={styles.removeButton}>
                  <X className={styles.removeIcon} />
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Language Selection */}
        <div className={styles.section}>
          <div className={styles.sectionHeader}>
            <div className={styles.sectionTitleGlow}></div>
            <h2 className={styles.sectionTitle}>
              <Languages className={styles.sectionIcon} />
              Select Target Language
            </h2>
          </div>
          
          <div className={styles.sectionContent}>
            <div className={styles.languagesGrid}>
              {languages.map((lang) => (
                <button
                  key={lang.code}
                  onClick={() => setSelectedLanguage(lang.code)}
                  className={`${styles.languageCard} ${
                    selectedLanguage === lang.code ? styles.languageCardSelected : ''
                  }`}
                >
                  <div className={styles.languageFlag}>{lang.flag}</div>
                  <div className={styles.languageName}>{lang.name}</div>
                  {selectedLanguage === lang.code && (
                    <div className={styles.selectedIndicator}>
                      <CheckCircle className={styles.selectedIcon} />
                    </div>
                  )}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Process Section */}
        <div className={styles.section}>
          <div className={styles.sectionHeader}>
            <div className={styles.sectionTitleGlow}></div>
            <h2 className={styles.sectionTitle}>
              <Sparkles className={styles.sectionIcon} />
              AI Processing
            </h2>
          </div>
          
          <div className={styles.sectionContent}>
            {!isProcessing && !isCompleted && !error && (
              <div className={styles.processReady}>
                {selectedFile && selectedLanguage && (
                  <div className={styles.processingSummary}>
                    <div className={styles.summaryItem}>
                      <FileVideo className={styles.summaryIcon} />
                      <span className={styles.summaryText}>{selectedFile.name}</span>
                    </div>
                    <div className={styles.summaryArrow}>→</div>
                    <div className={styles.summaryItem}>
                      <Languages className={styles.summaryIcon} />
                      <span className={styles.summaryText}>{getSelectedLanguageName()}</span>
                    </div>
                  </div>
                )}
                
                <button
                  onClick={uploadVideo}
                  disabled={!selectedFile || !selectedLanguage}
                  className={`${styles.processButton} ${
                    selectedFile && selectedLanguage ? styles.processButtonEnabled : styles.processButtonDisabled
                  }`}
                >
                  <Sparkles className={styles.processButtonIcon} />
                  Start AI Dubbing Process
                </button>
                
                {(!selectedFile || !selectedLanguage) && (
                  <p className={styles.processHint}>
                    Please upload a video and select a target language to continue
                  </p>
                )}
              </div>
            )}
            
            {isProcessing && (
              <div className={styles.processingActive}>
                <div className={styles.processingHeader}>
                  <Clock className={styles.processingIcon} />
                  <span className={styles.processingText}>Processing...</span>
                </div>
                
                <div className={styles.progressContainer}>
                  <div className={styles.progressBar}>
                    <div 
                      className={styles.progressFill}
                      style={{ width: `${progress}%` }}
                    >
                      <div className={styles.progressGlow}></div>
                    </div>
                  </div>
                  <div className={styles.progressText}>{Math.round(progress)}% Complete</div>
                  <div className={styles.progressStage}>{processingStage}</div>
                </div>
                
                <div className={styles.processingSteps}>
                  <div className={`${styles.step} ${progress > 20 ? styles.stepCompleted : progress > 0 ? styles.stepActive : ''}`}>
                    Audio extraction
                  </div>
                  <div className={`${styles.step} ${progress > 50 ? styles.stepCompleted : progress > 20 ? styles.stepActive : ''}`}>
                    Voice analysis
                  </div>
                  <div className={`${styles.step} ${progress > 80 ? styles.stepCompleted : progress > 50 ? styles.stepActive : ''}`}>
                    Language synthesis
                  </div>
                  <div className={`${styles.step} ${progress > 95 ? styles.stepCompleted : progress > 80 ? styles.stepActive : ''}`}>
                    Final rendering
                  </div>
                </div>
              </div>
            )}
            
            {isCompleted && (
              <div className={styles.processCompleted}>
                <div className={styles.completedHeader}>
                  <CheckCircle className={styles.completedIcon} />
                  <h3 className={styles.completedTitle}>Dubbing Completed!</h3>
                  <p className={styles.completedSubtitle}>Your video is ready with {getSelectedLanguageName()} dubbing</p>
                </div>
                
                <div className={styles.completedActions}>
                  <button onClick={previewVideo} className={styles.previewButton} data-dubbing-allowed>
                    <Play className={styles.actionIcon} />
                    Preview
                  </button>
                  <button onClick={downloadVideo} className={styles.downloadButton} data-dubbing-allowed>
                    <Download className={styles.actionIcon} />
                    Download
                  </button>
                </div>
                
                <div className={styles.completedStats}>
                  <div className={styles.stat}>
                    <span className={styles.statLabel}>Original</span>
                    <span className={styles.statValue}>English</span>
                  </div>
                  <div className={styles.stat}>
                    <span className={styles.statLabel}>Target</span>
                    <span className={styles.statValue}>{getSelectedLanguageName()}</span>
                  </div>
                  <div className={styles.stat}>
                    <span className={styles.statLabel}>Status</span>
                    <span className={styles.statValue}>Complete</span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DubbingEngine;