# 📘 Notora

**Your Knowledge. Your Space.**

Notora হলো students-এর জন্য একটা private notes workspace। ac.bd institutional email দিয়ে register করে, email verify করলে নিজের study notes cloud-এ রাখা যায়। প্রতিটি user শুধু নিজের notes দেখতে ও বদলাতে পারে।

🔗 **Live Demo:** [https://notora-sandy.vercel.app](https://notora-sandy.vercel.app/)

---

## ✨ Features

- 🔐 **Institutional login:** শুধু `@ac.bd` (এবং subdomain, যেমন `@iiuc.ac.bd`) email দিয়ে register ও login করা যায়।
- ✉️ **Email verification:** verify না করলে workspace-এ ঢোকা যায় না।
- 🔁 **Password reset:** Firebase reset email দিয়ে password ফিরে পাওয়া যায়।
- 🧭 **Protected routes:** `/dashboard` ও `/notes` শুধু verified user দেখতে পায়। Refresh দিলেও login থাকে।
- 📝 **Notes CRUD:** note তৈরি, দেখা, edit ও delete (delete-এর আগে confirmation)।
- 🏷️ **Note types:** Lecture Notes, Programming, Assignment, Exam Preparation, Research, Personal।
- 🔍 **Search ও filter:** title বা content দিয়ে search, এবং type অনুযায়ী filter।
- 📊 **Dashboard:** welcome message, মোট note, এই সপ্তাহের note, verification status, সাম্প্রতিক notes।
- 📱 **Responsive design:** mobile, tablet ও desktop-এ সুন্দরভাবে চলে।
- 🎨 **Modern UI:** glass effect, smooth animation, এবং motion কমাতে চাইলে তা বন্ধ থাকে।
- 🛡️ **Secure by design:** Firestore Security Rules-এ owner-only access, `userId` ও `createdAt` বদলানো বন্ধ।

---

## 🛠️ Tech Stack

| Area       | Technology                               |
| ---------- | ---------------------------------------- |
| Frontend   | React 18, Vite, JavaScript (JSX)         |
| Routing    | React Router DOM v6                      |
| Styling    | Tailwind CSS 3                           |
| Backend    | Firebase Authentication, Cloud Firestore |
| UI helpers | lucide-react, sonner (toast)             |
| Hosting    | Vercel                                   |

---

## 📸 Screenshots

| Landing page                     | Dashboard                               | My Notes                        |
| -------------------------------- | --------------------------------------- | ------------------------------- |
| ![Landing](screenshots/home.png) | ![Dashboard](screenshots/dashboard.png) | ![Notes](screenshots/notes.png) |

> Screenshot-গুলো `screenshots/` ফোল্ডারে রাখুন।

---

## 📂 Project Structure

```
notora/
├── public/
├── src/
│   ├── components/     # Navbar, Footer, AuthShell
│   ├── context/        # AuthContext (onAuthStateChanged)
│   ├── firebase/       # Firebase config (reads VITE_ env variables)
│   ├── lib/            # validation, note type helpers
│   ├── pages/          # Home, Login, Register, VerifyEmail, Dashboard, Notes, NotFound
│   ├── routes/         # ProtectedRoute
│   ├── services/       # authService, notesService
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── firestore.rules
├── vercel.json
├── .env.example
└── package.json
```

---

## ⚙️ Installation

**প্রয়োজন:** Node.js (LTS), npm, এবং একটা Firebase project।

```bash
# 1. Repository clone করুন
git clone https://github.com/<your-username>/Notera.git
cd Notera

# 2. Dependencies install করুন
npm install

# 3. Environment file তৈরি করুন
cp .env.example .env     # Windows: copy .env.example .env

# 4. .env-এ আপনার Firebase config বসান, তারপর চালান
npm run dev
```

Browser-এ `http://localhost:5173` খুলুন।

**Production build:**

```bash
npm run build
npm run preview
```

---

## 🔑 Environment Variables

`.env.example`-এর ৬টা variable `.env`-এ বসান। Firebase Console > Project settings > Your apps থেকে মানগুলো নিন।

```env
VITE_FIREBASE_API_KEY=your_api_key_here
VITE_FIREBASE_AUTH_DOMAIN=your-project-id.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your-project-id
VITE_FIREBASE_STORAGE_BUCKET=your-project-id.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=000000000000
VITE_FIREBASE_APP_ID=1:000000000000:web:xxxxxxxxxxxx
```

> ⚠️ `.env` কখনো GitHub-এ push করবেন না। এটা `.gitignore`-এ আছে।

---

## 🔥 Firebase Configuration

1. **Authentication:** Build > Authentication > Get started, তারপর **Email/Password** চালু করুন।
2. **Authorized domains:** Authentication > Settings > Authorized domains-এ `localhost` থাকে। Vercel domain (`notora-sandy.vercel.app`) যোগ করুন।
3. **Firestore:** Build > Firestore Database > Create database, **production mode** বেছে নিন।
4. **Rules:** Firestore > Rules-এ `firestore.rules`-এর লেখা পেস্ট করে **Publish** করুন।

### Collection structure

Collection: `notes` (একমাত্র collection)

| Field       | Type      | বিবরণ                                      |
| ----------- | --------- | ------------------------------------------ |
| `title`     | string    | note-এর শিরোনাম                            |
| `content`   | string    | প্রথম লাইনে `Type: <type>`, তারপর মূল লেখা |
| `userId`    | string    | Firebase Auth UID                          |
| `createdAt` | timestamp | server timestamp                           |

### Firestore Security Rules

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {

    function signedInVerifiedInstitutional() {
      return request.auth != null
        && request.auth.token.email_verified == true
        && request.auth.token.email.matches('.*@([a-z0-9-]+\\.)*ac\\.bd');
    }

    match /notes/{noteId} {
      allow read, delete: if signedInVerifiedInstitutional()
        && resource.data.userId == request.auth.uid;

      allow create: if signedInVerifiedInstitutional()
        && request.resource.data.keys().hasOnly(['title', 'content', 'userId', 'createdAt'])
        && request.resource.data.userId == request.auth.uid
        && request.resource.data.title is string
        && request.resource.data.content is string
        && request.resource.data.createdAt is timestamp;

      allow update: if signedInVerifiedInstitutional()
        && resource.data.userId == request.auth.uid
        && request.resource.data.keys().hasOnly(['title', 'content', 'userId', 'createdAt'])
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

---

## 🚀 Deployment (Vercel)

1. GitHub repository-টা Vercel-এ **Import** করুন।
2. Framework: **Vite**। Build command: `npm run build`, Output: `dist`।
3. **Environment Variables**-এ `VITE_FIREBASE_*` ৬টা যোগ করুন।
4. **Deploy** চাপুন।
5. Firebase-এ Vercel domain যোগ করুন (উপরের Authorized domains ধাপ)।

`vercel.json` সব route-কে `index.html`-এ পাঠায়, তাই `/dashboard`-এ সরাসরি গেলেও 404 আসে না।

> Environment variable বদলালে Vercel-এ **Redeploy** করতে হবে।

---

## 🧪 Testing Checklist

- [ ] `@ac.bd` দিয়ে register, verification email আসে
- [ ] Verify না করলে `/dashboard` বা `/notes`-এ ঢোকা যায় না
- [ ] Login, তারপর page refresh দিলেও login থাকে
- [ ] Note তৈরি, edit, delete (confirmation সহ)
- [ ] Search ও type filter কাজ করে
- [ ] Sign out-এর পরে private page বন্ধ থাকে
- [ ] Mobile ও desktop-এ layout ঠিক থাকে

---

## 👤 Author

**Maheecse**

---

## 📄 License

এই project শিক্ষামূলক উদ্দেশ্যে তৈরি। CSE-2340 Software Development I, International Islamic University Chittagong (IIUC)।
