import express from 'express';
import mongoose from 'mongoose';
import multer from 'multer';
import cors from 'cors';
import path from 'path';
import fs from 'fs';
import { spawn } from 'child_process';
import dotenv from 'dotenv';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import crypto from 'crypto';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;
const BACKEND_URL = process.env.BACKEND_URL || `http://localhost:${PORT}`;

// Middleware
app.use(cors());
app.use(express.json());
app.use('/uploads', express.static('uploads'));
app.use('/outputs', express.static('outputs'));

// MongoDB Connection
mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/VideoDubbingApp', {
    useNewUrlParser: true,
    useUnifiedTopology: true,
});

// You'll need to install: npm install bcryptjs jsonwebtoken

// Add this near the top after other constants
const JWT_SECRET = process.env.JWT_SECRET ;;

// User Model Schema - Add this after the Video schema
const userSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true, lowercase: true },
    password: { type: String, required: true },
    avatar: { type: String, default: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face' },
    resetPasswordToken: { type: String, default: null },
    resetPasswordExpires: { type: Date, default: null },
    createdAt: { type: Date, default: Date.now },
}, { timestamps: true });

const User = mongoose.model('User', userSchema);

// Middleware to verify JWT token
const authenticateToken = (req, res, next) => {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];

    if (!token) {
        return res.status(401).json({ success: false, message: 'Access token required' });
    }

    jwt.verify(token, JWT_SECRET, (err, user) => {
        if (err) {
            return res.status(403).json({ success: false, message: 'Invalid or expired token' });
        }
        req.user = user;
        next();
    });
};

// ============= AUTHENTICATION ROUTES =============

// POST route for user signup
app.post('/api/auth/signup', async (req, res) => {
    try {
        const { name, email, password } = req.body;

        // Validate input
        if (!name || !email || !password) {
            return res.status(400).json({ 
                success: false, 
                message: 'All fields are required' 
            });
        }

        if (password.length < 6) {
            return res.status(400).json({ 
                success: false, 
                message: 'Password must be at least 6 characters' 
            });
        }

        // Check if user already exists
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(409).json({ 
                success: false, 
                message: 'Email already registered' 
            });
        }

        // Hash password
        const hashedPassword = await bcrypt.hash(password, 10);

        // Create new user
        const user = new User({
            name,
            email,
            password: hashedPassword
        });

        await user.save();

        // Generate JWT token
        const token = jwt.sign(
            { userId: user._id, email: user.email },
            JWT_SECRET,
            { expiresIn: '7d' }
        );

        // Return user data (without password)
        res.status(201).json({
            success: true,
            message: 'Account created successfully',
            token,
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                avatar: user.avatar
            }
        });

    } catch (error) {
        console.error('Signup error:', error);
        res.status(500).json({ 
            success: false, 
            message: 'Server error during signup' 
        });
    }
});

// POST route for user login
app.post('/api/auth/login', async (req, res) => {
    try {
        const { email, password } = req.body;

        // Validate input
        if (!email || !password) {
            return res.status(400).json({ 
                success: false, 
                message: 'Email and password are required' 
            });
        }

        // Find user
        const user = await User.findOne({ email });
        if (!user) {
            return res.status(401).json({ 
                success: false, 
                message: 'Invalid email or password' 
            });
        }

        // Verify password
        const isPasswordValid = await bcrypt.compare(password, user.password);
        if (!isPasswordValid) {
            return res.status(401).json({ 
                success: false, 
                message: 'Invalid email or password' 
            });
        }

        // Generate JWT token
        const token = jwt.sign(
            { userId: user._id, email: user.email },
            JWT_SECRET,
            { expiresIn: '7d' }
        );

        // Return user data (without password)
        res.json({
            success: true,
            message: 'Login successful',
            token,
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                avatar: user.avatar
            }
        });

    } catch (error) {
        console.error('Login error:', error);
        res.status(500).json({ 
            success: false, 
            message: 'Server error during login' 
        });
    }
});

// POST route for forgot password (generates reset token)
app.post('/api/auth/forgot-password', async (req, res) => {
    try {
        const { email } = req.body;

        if (!email) {
            return res.status(400).json({ 
                success: false, 
                message: 'Email is required' 
            });
        }

        const user = await User.findOne({ email });
        if (!user) {
            // Don't reveal if user exists for security
            return res.json({
                success: true,
                message: 'If an account exists with this email, a password reset link has been sent.'
            });
        }

        // Generate reset token
        const resetToken = crypto.randomBytes(32).toString('hex');
        const hashedToken = crypto.createHash('sha256').update(resetToken).digest('hex');

        user.resetPasswordToken = hashedToken;
        user.resetPasswordExpires = Date.now() + 3600000; // 1 hour
        await user.save();

        // In production, send email with reset link
        // For now, we'll return the token (remove this in production!)
        const resetUrl = `http://localhost:3000/reset-password/${resetToken}`;
        
        console.log(`Password reset URL for ${email}: ${resetUrl}`);

        res.json({
            success: true,
            message: 'If an account exists with this email, a password reset link has been sent.',
            // Remove this in production - only for development
            resetToken,
            resetUrl
        });

    } catch (error) {
        console.error('Forgot password error:', error);
        res.status(500).json({ 
            success: false, 
            message: 'Server error processing request' 
        });
    }
});

// POST route for reset password
app.post('/api/auth/reset-password', async (req, res) => {
    try {
        const { token, newPassword } = req.body;

        if (!token || !newPassword) {
            return res.status(400).json({ 
                success: false, 
                message: 'Token and new password are required' 
            });
        }

        if (newPassword.length < 6) {
            return res.status(400).json({ 
                success: false, 
                message: 'Password must be at least 6 characters' 
            });
        }

        // Hash the token from URL to compare with stored hash
        const hashedToken = crypto.createHash('sha256').update(token).digest('hex');

        // Find user with valid reset token
        const user = await User.findOne({
            resetPasswordToken: hashedToken,
            resetPasswordExpires: { $gt: Date.now() }
        });

        if (!user) {
            return res.status(400).json({ 
                success: false, 
                message: 'Invalid or expired reset token' 
            });
        }

        // Hash new password
        user.password = await bcrypt.hash(newPassword, 10);
        user.resetPasswordToken = null;
        user.resetPasswordExpires = null;
        await user.save();

        res.json({
            success: true,
            message: 'Password reset successfully'
        });

    } catch (error) {
        console.error('Reset password error:', error);
        res.status(500).json({ 
            success: false, 
            message: 'Server error resetting password' 
        });
    }
});


app.get('/api/auth/verify', authenticateToken, async (req, res) => {
    try {
        const user = await User.findById(req.user.userId).select('-password');
        if (!user) {
            return res.status(404).json({ 
                success: false, 
                message: 'User not found' 
            });
        }

        res.json({
            success: true,
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                avatar: user.avatar
            }
        });
    } catch (error) {
        console.error('Verify token error:', error);
        res.status(500).json({ 
            success: false, 
            message: 'Server error verifying token' 
        });
    }
});

// Video Model Schema
const videoSchema = new mongoose.Schema({
    title: { type: String, required: true },
    originalVideoPath: { type: String, required: true },
    dubbedVideoPath: { type: String, default: null },
    targetLanguage: { type: String, required: true },
    targetLanguageName: { type: String, required: true },
    status: { type: String, enum: ['uploaded', 'processing', 'completed', 'failed'], default: 'uploaded' },
    progress: { type: Number, default: 0 },
    processingStage: { type: String, default: 'Waiting in queue' },
    fileSize: { type: Number, default: 0 },
    errorMessage: { type: String, default: null },
    uploadedAt: { type: Date, default: Date.now },
    completedAt: { type: Date, default: null },
}, { timestamps: true });

const Video = mongoose.model('Video', videoSchema);

// Ensure required directories exist on startup
const ensureDirectories = () => {
    const directories = ['uploads', 'outputs'];
    directories.forEach(dir => {
        if (!fs.existsSync(dir)) {
            console.log(`Creating directory: ${dir}`);
            fs.mkdirSync(dir, { recursive: true });
        }
    });
};

ensureDirectories();

// Configure multer for file uploads
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, 'uploads/');
    },
    filename: (req, file, cb) => {
        const uniqueSuffix = `${Date.now()}-${Math.round(Math.random() * 1E9)}`;
        const extension = path.extname(file.originalname);
        cb(null, `${uniqueSuffix}${extension}`);
    }
});

const fileFilter = (req, file, cb) => {
    if (file.mimetype.startsWith('video/')) {
        cb(null, true);
    } else {
        cb(new Error('File type not supported. Please upload a video.'), false);
    }
};

const upload = multer({
    storage: storage,
    fileFilter: fileFilter,
    limits: { fileSize: 500 * 1024 * 1024 } // 500MB limit
});

// POST route to upload video and start the dubbing process
app.post('/api/videos/upload', upload.single('video'), async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ success: false, message: 'No video file was provided.' });
        }

        const { targetLanguage, targetLanguageName } = req.body;
        if (!targetLanguage || !targetLanguageName) {
            fs.unlinkSync(req.file.path); // Clean up the uploaded file
            return res.status(400).json({ success: false, message: 'Target language details are required.' });
        }

        const video = new Video({
            title: req.file.originalname,
            originalVideoPath: req.file.path,
            targetLanguage,
            targetLanguageName,
            fileSize: req.file.size,
            status: 'processing', // Set to processing immediately
        });
        await video.save();

        console.log(`Spawning Python script for video ID: ${video._id}`);
        const pythonProcess = spawn('python', [
            path.resolve('python_service/dub_script.py'), // Use absolute path for robustness
            '--video-path', path.resolve(req.file.path),
            '--target-language', targetLanguage,
            '--video-id', video._id.toString(),
            '--backend-url', BACKEND_URL
        ]);

        // Listen for output and errors from the Python script for debugging
        pythonProcess.stdout.on('data', (data) => {
            console.log(`[Python STDOUT]: ${data.toString().trim()}`);
        });

        pythonProcess.stderr.on('data', (data) => {
            console.error(`[Python STDERR]: ${data.toString().trim()}`);
        });

        pythonProcess.on('close', (code) => {
            console.log(`Python process for video ${video._id} exited with code ${code}.`);
            // Optional: Handle unexpected script exit
            if (code !== 0) {
                Video.findById(video._id).then(v => {
                    if (v && v.status === 'processing') {
                        v.status = 'failed';
                        v.errorMessage = `Processing script exited unexpectedly with code ${code}. Check server logs for details.`;
                        v.save();
                    }
                });
            }
        });

        // Respond to the client immediately, letting them know the process has started
        res.status(202).json({
            success: true,
            message: 'Video uploaded successfully. Processing has started in the background.',
            videoId: video._id
        });

    } catch (error) {
        console.error('Error in /upload endpoint:', error);
        res.status(500).json({ success: false, message: 'An internal server error occurred.', error: error.message });
    }
});

// GET route to check a specific video's processing status
app.get('/api/videos/:videoId/status', async (req, res) => {
    try {
        const video = await Video.findById(req.params.videoId);
        if (!video) {
            return res.status(404).json({ success: false, message: 'Video not found.' });
        }
        res.json({ success: true, data: video });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Failed to retrieve video status.' });
    }
});

// GET route to fetch a list of all videos with pagination
app.get('/api/videos', async (req, res) => {
    try {
        const videos = await Video.find().sort({ createdAt: -1 });
        console.log(`Found ${videos.length} total videos`);
        // console.log('Videos:', videos.map(v => ({ id: v._id, title: v.title, status: v.status })));
        res.json({ success: true, data: videos });
    } catch (error) {
        console.error('Error fetching videos:', error);
        res.status(500).json({ success: false, message: 'Failed to fetch videos.' });
    }
});

// POST route for the Python script to update a video's status
app.post('/api/videos/:videoId/update-status', async (req, res) => {
    try {
        const { videoId } = req.params;
        const { status, progress, processingStage, dubbedVideoPath, errorMessage } = req.body;
        
        const video = await Video.findById(videoId);
        if (!video) {
            return res.status(404).json({ success: false, message: 'Video not found' });
        }

        if (status) video.status = status;
        if (progress !== undefined) video.progress = progress;
        if (processingStage) video.processingStage = processingStage;
        if (dubbedVideoPath) video.dubbedVideoPath = dubbedVideoPath;
        if (errorMessage) video.errorMessage = errorMessage;
        if (status === 'completed') video.completedAt = new Date();

        await video.save();
        res.json({ success: true, message: 'Status updated.' });
    } catch (error) {
        console.error('Status update callback error:', error);
        res.status(500).json({ success: false, message: 'Failed to update video status.' });
    }
});

// DELETE route to remove a video
// DELETE route to remove a video
app.delete('/api/videos/:videoId', async (req, res) => {
    try {
        const video = await Video.findById(req.params.videoId);
        if (!video) {
            return res.status(404).json({ success: false, message: 'Video not found.' });
        }
        
        // Delete physical files
        if (fs.existsSync(video.originalVideoPath)) {
            fs.unlinkSync(video.originalVideoPath);
        }
        if (video.dubbedVideoPath && fs.existsSync(video.dubbedVideoPath)) {
            fs.unlinkSync(video.dubbedVideoPath);
        }
        
        // Delete from database
        await Video.findByIdAndDelete(req.params.videoId);
        res.json({ success: true, message: 'Video deleted successfully.' });
    } catch (error) {
        console.error('Delete error:', error);
        res.status(500).json({ success: false, message: 'Failed to delete video.' });
    }
});
// GET route to download the final dubbed video
app.get('/api/videos/:videoId/download', async (req, res) => {
    try {
        const video = await Video.findById(req.params.videoId);
        if (!video) {
            return res.status(404).send('Video not found.');
        }
        if (video.status !== 'completed' || !video.dubbedVideoPath) {
            return res.status(400).send('Video is not yet ready for download.');
        }
        if (!fs.existsSync(video.dubbedVideoPath)) {
            return res.status(404).send('Dubbed video file is missing.');
        }
        res.download(video.dubbedVideoPath);
    } catch (error) {
        res.status(500).send('Error downloading file.');
    }
});

// Global error handler for multer errors
app.use((error, req, res, next) => {
    if (error instanceof multer.MulterError) {
        return res.status(400).json({
            success: false,
            message: `File upload error: ${error.message}`
        });
    }
    next(error);
});

// Health check endpoint
app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', timestamp: new Date() });
});

// Start the server
app.listen(PORT, () => {
    console.log(`🚀 Server is running on http://localhost:${PORT}`);
    console.log(`CALLBACK_URL for Python script: ${BACKEND_URL}`);
});