# Notora

### Your Knowledge. Your Space.

Notora is a private cloud-based note management workspace designed for students. It allows users with verified institutional email addresses (`@ac.bd`) to securely create, organize, search, and manage their study notes from any device.

Each user has access only to their own notes, with Firebase Authentication and Firestore Security Rules enforcing access control.

**Live Demo:** https://notora-sandy.vercel.app/  
**Repository:** https://github.com/maheecse/Notora

---

## Features

- **Institutional Authentication:** Registration and login restricted to `@ac.bd` email addresses, including subdomains such as `@iiuc.ac.bd`.
- **Email Verification:** Users must verify their institutional email before accessing the workspace.
- **Password Recovery:** Firebase-powered password reset functionality.
- **Protected Routes:** Dashboard and Notes pages are accessible only to authenticated and verified users.
- **Persistent Authentication:** Login sessions remain active across page refreshes.
- **Notes Management:** Create, view, edit, and delete personal notes with deletion confirmation.
- **Note Categories:** Lecture Notes, Programming, Assignment, Exam Preparation, Research, and Personal.
- **Search and Filtering:** Search notes by title or content and filter them by category.
- **Dashboard Overview:** Displays total notes, weekly activity, verification status, and recently created notes.
- **Responsive Interface:** Optimized for mobile, tablet, and desktop screens.
- **Modern UI:** Glassmorphism-inspired design, smooth animations, and reduced-motion support.
- **Data Security:** Firestore Security Rules enforce owner-only access and prevent unauthorized changes to ownership and creation timestamps.

---

## Technology Stack

| Category       | Technology                       |
| -------------- | -------------------------------- |
| Frontend       | React 18, Vite, JavaScript (JSX) |
| Routing        | React Router DOM v6              |
| Styling        | Tailwind CSS 3                   |
| Authentication | Firebase Authentication          |
| Database       | Cloud Firestore                  |
| UI Icons       | Lucide React                     |
| Notifications  | Sonner                           |
| Deployment     | Vercel                           |

---

## Project Structure

```text
Notora/
├── public/
├── src/
│   ├── components/
│   ├── context/
│   ├── firebase/
│   ├── lib/
│   ├── pages/
│   ├── routes/
│   ├── services/
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── firestore.rules
├── vercel.json
├── .env.example
├── .gitignore
└── package.json
```

---

## Getting Started

### Prerequisites

Make sure you have the following installed:

- [Node.js (LTS)](https://nodejs.org/)
- npm
- A Firebase project

### 1. Clone the Repository

```bash
git clone https://github.com/maheecse/Notora.git
cd Notora
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure Environment Variables

Create a `.env` file in the project root using the example file:

**Windows:**

```bash
copy .env.example .env
```

Add your Firebase configuration to `.env`:

```env
VITE_FIREBASE_API_KEY=your_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_storage_bucket
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id
```

Get these values from:

Firebase Console → Project Settings → General → Your apps.

### 4. Start the Development Server

```bash
npm run dev
```

Open `http://localhost:5173` in your browser.

### 5. Create a Production Build

```bash
npm run build
```

To preview the production build locally:

```bash
npm run preview
```

---

## Firebase Configuration

Notora uses Firebase Authentication and Cloud Firestore.

### Authentication Setup

1. Open Firebase Console.
2. Navigate to **Build → Authentication**.
3. Select **Get started**.
4. Enable the **Email/Password** sign-in provider.

### Authorized Domains

Navigate to:

Authentication → Settings → Authorized domains.

Add your Vercel deployment domain:

```text
notora-sandy.vercel.app
```

Also keep `localhost` for local development.

### Firestore Database

1. Navigate to **Build → Firestore Database**.
2. Create a Firestore database.
3. Configure the database and deploy the provided security rules.

### Database Structure

Notora uses a single Firestore collection named `notes`.

| Field       | Data Type | Description                    |
| ----------- | --------- | ------------------------------ |
| `title`     | String    | Note title                     |
| `content`   | String    | Note category and content      |
| `userId`    | String    | Firebase Authentication UID    |
| `createdAt` | Timestamp | Server-generated creation time |

The note category is stored as the first line of the `content` field.

### Firestore Security Rules

The rules below enforce verified institutional-user access and owner-only note operations.

```javascript
rules_version = '2';

service cloud.firestore {
  match /databases/{database}/documents {

    function signedInVerifiedInstitutional() {
      return request.auth != null
        && request.auth.token.email_verified == true
        && request.auth.token.email.matches(
          '.*@([a-z0-9-]+\\.)*ac\\.bd'
        );
    }

    match /notes/{noteId} {

      allow read, delete: if signedInVerifiedInstitutional()
        && resource.data.userId == request.auth.uid;

      allow create: if signedInVerifiedInstitutional()
        && request.resource.data.keys().hasOnly([
          'title', 'content', 'userId', 'createdAt'
        ])
        && request.resource.data.userId == request.auth.uid
        && request.resource.data.title is string
        && request.resource.data.content is string
        && request.resource.data.createdAt is timestamp;

      allow update: if signedInVerifiedInstitutional()
        && resource.data.userId == request.auth.uid
        && request.resource.data.keys().hasOnly([
          'title', 'content', 'userId', 'createdAt'
        ])
        && request.resource.data.userId == resource.data.userId
        && request.resource.data.createdAt == resource.data.createdAt
        && request.resource.data.title is string
        && request.resource.data.content is string;
    }

    match /{document=**} {
      allow read, write: if false;
    }
  }
}
```

Copy the rules into:

Firebase Console → Firestore Database → Rules.

Click **Publish** to apply them.

---

## Deployment

Notora is deployed using Vercel.

### Deploy with Vercel

1. Push the project to GitHub.
2. Open [Vercel](https://vercel.com/).
3. Import the `maheecse/Notora` repository.
4. Select **Vite** as the framework preset.
5. Use the following build settings:

| Setting          | Value           |
| ---------------- | --------------- |
| Framework Preset | Vite            |
| Build Command    | `npm run build` |
| Output Directory | `dist`          |
| Install Command  | `npm install`   |

6. Add all six Firebase environment variables from `.env` under **Environment Variables**.
7. Click **Deploy**.

After deployment, add your Vercel domain to Firebase Authentication's Authorized Domains.

**Important:** Whenever environment variables are changed in Vercel, trigger a new deployment for the changes to take effect.

The included `vercel.json` handles SPA routing so that direct navigation and page refreshes on routes such as `/dashboard` and `/notes` work correctly.

---

## Testing Checklist

- [ ] Register using a valid `@ac.bd` institutional email.
- [ ] Receive and complete email verification.
- [ ] Verify that unverified users cannot access protected routes.
- [ ] Log in and confirm authentication persists after refreshing.
- [ ] Create, view, edit, and delete notes.
- [ ] Test search and category filtering.
- [ ] Confirm that users cannot access another user's notes.
- [ ] Sign out and verify that protected pages are inaccessible.
- [ ] Test the interface on mobile and desktop.
- [ ] Verify that the deployed application works correctly.

---

## Author

**Maheecse**  
CSE Student  
International Islamic University Chittagong (IIUC)

---

## License

This project was developed for educational purposes as part of **CSE-2340: Software Development I** at International Islamic University Chittagong (IIUC).
