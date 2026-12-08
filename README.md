# Login Test - Cross-Device Auth Demo

A React + Vite application demonstrating cross-device login/signup with persistent data using Firebase Authentication and Firestore.

## 🌐 Live Demo

**URL:** https://realtoblerone.github.io/login-test/

## ✨ Features

- **Email/Password Authentication** - Sign up and login with Firebase Auth
- **Cross-Device Persistence** - All data syncs across devices via Firestore
- **Real-time Sync** - Changes auto-save every 2 seconds
- **Customizable Dashboard** with:
  - 📝 Notes (auto-save textarea)
  - 🎨 Theme switching (Light/Dark mode)
  - 🎨 Accent color picker
  - 💬 Custom welcome message
  - 🔢 Counter with increment/decrement/reset
  - ✅ Todo list with add/toggle/delete
  - 📱 Device info display for testing

## 🚀 Quick Start

### 1. Create a Firebase Project

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Click "Add project" → name it → continue
3. Enable **Google Analytics** (optional)
4. Once created, click the **Web app** icon (</>)
5. Register app → copy the config object

### 2. Enable Authentication & Firestore

**Authentication:**
- Go to Authentication → Sign-in method
- Enable **Email/Password** provider
- Save

**Firestore Database:**
- Go to Firestore Database → Create database
- Start in **production mode** (or test mode for development)
- Choose a location

### 3. Configure Environment Variables

Copy `.env.example` to `.env.local` and fill in your Firebase config:

```bash
cp .env.example .env.local
```

```env
VITE_FIREBASE_API_KEY=your_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id
```

### 4. Local Development

```bash
npm install
npm run dev
```

Open http://localhost:5173

### 5. Deploy to GitHub Pages

The repository includes a GitHub Actions workflow (`.github/workflows/deploy.yml`) that automatically deploys on push to master.

**Required:** Add Firebase config as **GitHub Repository Secrets**:
1. Go to your repo → Settings → Secrets and variables → Actions
2. Add these secrets (same values as `.env.local`):
   - `VITE_FIREBASE_API_KEY`
   - `VITE_FIREBASE_AUTH_DOMAIN`
   - `VITE_FIREBASE_PROJECT_ID`
   - `VITE_FIREBASE_STORAGE_BUCKET`
   - `VITE_FIREBASE_MESSAGING_SENDER_ID`
   - `VITE_FIREBASE_APP_ID`

3. Push to master → GitHub Actions will build & deploy

## 🧪 Cross-Device Testing

1. Open the deployed URL on **Device A** (desktop browser)
2. Sign up / Login
3. Modify: notes, theme, color, counter, todos
4. Open the **same URL on Device B** (phone, another browser, incognito)
5. Login with same credentials
6. ✅ All your data should appear instantly!

## 📁 Project Structure

```
src/
├── firebase.js         # Firebase initialization
├── AuthContext.jsx     # React context for auth state
├── AuthForms.jsx       # Login/Signup form components
├── Dashboard.jsx       # Main dashboard with editable widgets
├── firestore.js        # Firestore CRUD operations
├── App.jsx             # Main app component
├── App.css             # All styles (with dark mode support)
└── main.jsx            # Entry point
```

## 🔧 Tech Stack

- **React 19** + **Vite 6**
- **Firebase Auth** (Email/Password)
- **Firestore** (Real-time database)
- **GitHub Pages** + **GitHub Actions** (CI/CD)
- **CSS Custom Properties** (Theming)

## 🔒 Security Notes

- `.env.local` is in `.gitignore` - never commit real credentials
- GitHub Actions uses **Repository Secrets** for production builds
- Firestore rules should be configured for production (see below)

### Firestore Rules (Production)

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /userData/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
  }
}
```

## 📄 License

MIT