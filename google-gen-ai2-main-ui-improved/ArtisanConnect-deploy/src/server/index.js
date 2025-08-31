import 'dotenv/config';
import express from "express";
import { registerRoutes } from "./routes.js";
import { setupVite, serveStatic } from "./vite.js";
import cookieParser from "cookie-parser";
import { connectMongoDB, MongoDBDatabase } from "./mongodb.js";
import { EnhancedAuth } from "./auth.js";

const app = express();

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());

// Logging middleware
app.use((req, res, next) => {
  const start = Date.now();
  res.on("finish", () => {
    const duration = Date.now() - start;
    if (req.path.startsWith("/api")) {
      console.log(`${req.method} ${req.path} ${res.statusCode} in ${duration}ms`);
    }
  });
  next();
});

(async () => {
  try {
    // Connect to MongoDB
    await connectMongoDB();
    
    // Initialize MongoDB database
    const mongoDatabase = new MongoDBDatabase();
    try {
      await mongoDatabase.initializeSampleData();
      console.log('✅ Demo user created: demo@artisanconnect.com / demo123');
    } catch (error) {
      console.warn('⚠️ Could not initialize sample data:', error.message);
    }
    
    // Initialize authentication system
    const auth = new EnhancedAuth();
    
    // Make database and auth available globally
    global.database = mongoDatabase;
    global.auth = auth;
    
    const server = await registerRoutes(app);

    // Error handling middleware
    app.use((err, _req, res, _next) => {
      const status = err.status || err.statusCode || 500;
      const message = err.message || "Internal Server Error";
      res.status(status).json({ message });
      console.error('Server error:', err);
    });

    // Setup Vite in development, serve static files in production
    if (process.env.NODE_ENV === "development") {
      await setupVite(app, server);
    } else {
      serveStatic(app);
    }

    // Start server
    const port = parseInt(process.env.PORT || '5000', 10);
    server.listen({
      port,
      host: "0.0.0.0",
    }, () => {
      console.log(`🚀 ArtisanConnect server running on port ${port}`);
      console.log(`📱 Frontend: http://localhost:${port}`);
      console.log(`🔧 API: http://localhost:${port}/api`);
    });
  } catch (error) {
    console.error('❌ Failed to start server:', error);
    process.exit(1);
  }
})();