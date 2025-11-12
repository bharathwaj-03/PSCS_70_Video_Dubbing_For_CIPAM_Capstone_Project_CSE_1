//DubbingEngine.jsx
import { useState, useRef } from 'react';
import { Upload, Play, Download, Languages, FileVideo, X, CheckCircle, Clock, Sparkles } from 'lucide-react';
import styles from './DubbingEngine.module.css';

const DubbingEngine = () => {
  const [selectedFile, setSelectedFile] = useState(null);
  const [selectedLanguage, setSelectedLanguage] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [progress, setProgress] = useState(0);
  const [isCompleted, setIsCompleted] = useState(false);
  const fileInputRef = useRef(null);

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

  const handleFileSelect = (event) => {
    const file = event.target.files[0];
    if (file && file.type.startsWith('video/')) {
      setSelectedFile(file);
      setIsCompleted(false);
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
    }
  };

  const removeFile = () => {
    setSelectedFile(null);
    setIsCompleted(false);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const startDubbing = () => {
    if (!selectedFile || !selectedLanguage) return;
    
    setIsProcessing(true);
    setProgress(0);
    
    // Simulate processing
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsProcessing(false);
          setIsCompleted(true);
          return 100;
        }
        return prev + Math.random() * 15;
      });
    }, 500);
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
      {/* Animated Background */}
      <div className={styles.backgroundOverlay}>
        <div className={styles.bgCircle1}></div>
        <div className={styles.bgCircle2}></div>
        <div className={styles.bgCircle3}></div>
      </div>

      <div className={styles.content}>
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
            {!isProcessing && !isCompleted && (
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
                  onClick={startDubbing}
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
                  <button className={styles.previewButton}>
                    <Play className={styles.actionIcon} />
                    Preview
                  </button>
                  <button className={styles.downloadButton}>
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
                    <span className={styles.statLabel}>Time</span>
                    <span className={styles.statValue}>2m 34s</span>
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