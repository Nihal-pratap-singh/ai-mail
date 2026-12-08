
const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const path = require('path');

const connectDB = require('./config/db');
const authRoutes = require('./routes/authRoutes');
const aiRoutes = require('./routes/aiRoutes');

// Load environment variables
dotenv.config();

// Validate required environment variables
const requiredEnvVars = [
    'MONGODB_URI',
    'JWT_SECRET',
    'GROQ_API_KEY'
];

const missingEnvVars = requiredEnvVars.filter(
    (envVar) => !process.env[envVar]
);

if (missingEnvVars.length > 0) {
    console.error(
        `Missing required environment variables: ${missingEnvVars.join(', ')}`
    );
    process.exit(1);
}

// Initialize Express
const app = express();

// Middleware
app.use(cors({
    origin: process.env.FRONTEND_URL || true,
    credentials: true
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Connect MongoDB
connectDB();

// API Routes
app.use('/api/auth', authRoutes);
app.use('/api/ai', aiRoutes);

// Frontend build path
const clientBuildPath = path.join(__dirname, '..', 'client', 'dist');

// Serve frontend static files
app.use(express.static(clientBuildPath));

// Frontend fallback (Express 5 compatible)
app.use((req, res, next) => {
    if (req.path.startsWith('/api')) {
        return next();
    }

    res.sendFile(
        path.join(clientBuildPath, 'index.html'),
        (err) => {
            if (err) {
                next(err);
            }
        }
    );
});

// API 404 handler
app.use((req, res, next) => {
    if (req.path.startsWith('/api')) {
        return res.status(404).json({
            success: false,
            message: `API route not found: ${req.originalUrl}`
        });
    }

    next();
});

// Global error handler
app.use((err, req, res, next) => {
    console.error('Server Error:', err);

    res.status(err.status || 500).json({
        success: false,
        message: err.message || 'Internal Server Error'
    });
});

// Start server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
