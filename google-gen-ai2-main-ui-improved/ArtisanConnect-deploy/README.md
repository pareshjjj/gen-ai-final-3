# ArtisanConnect

A platform connecting artisans with customers, powered by AI.

## Deployment to Render

### Prerequisites

1. A [Render](https://render.com) account
2. MongoDB database (you can use MongoDB Atlas)
3. Firebase project for authentication
4. Google AI (Gemini) API key

### Deployment Steps

1. Fork or clone this repository
2. Create a new Web Service on Render
3. Connect your repository
4. Configure the following environment variables in Render:
   - `PORT` (Render will provide this)
   - `NODE_ENV=production`
   - `MONGODB_URI` (Your MongoDB connection string)
   - `VITE_FIREBASE_API_KEY`
   - `VITE_FIREBASE_AUTH_DOMAIN`
   - `VITE_FIREBASE_PROJECT_ID`
   - `VITE_FIREBASE_STORAGE_BUCKET`
   - `VITE_FIREBASE_MESSAGING_SENDER_ID`
   - `VITE_FIREBASE_APP_ID`
   - `GEMINI_API_KEY`

5. Use the following build and start commands in Render:
   - Build Command: `npm install`
   - Start Command: `npm start`

### Local Development

1. Clone the repository
2. Copy `.env.example` to `.env` and fill in your environment variables
3. Install dependencies:
   ```bash
   npm install
   ```
4. Start the development server:
   ```bash
   npm run dev
   ```

The application will be available at `http://localhost:5000`

## Project Structure

```
ArtisanConnect/
├── src/
│   ├── client/           # React frontend
│   │   ├── components/   # UI components
│   │   ├── hooks/       # Custom React hooks
│   │   ├── lib/         # Utility functions
│   │   ├── pages/       # Page components
│   │   └── index.html   # HTML entry point
│   └── server/          # Express backend
│       ├── routes.js    # API routes
│       └── index.js     # Server entry point
├── package.json
├── vite.config.js
└── tailwind.config.js
```