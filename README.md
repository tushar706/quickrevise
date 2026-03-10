# ⚡ QuickRevise — GATE Last Minute Revision Platform

React + Vite frontend for GATE aspirants. Formula cards, PYQ browser, quiz mode, blog, and admin panel.

---

## 🚀 Setup (VS Code mein run karne ke liye)

### Step 1 — Node.js install karo (agar nahi hai)
Download: https://nodejs.org (LTS version)

Verify:
```
node -v
npm -v
```

### Step 2 — Project folder open karo VS Code mein
```
code quickrevise
```

### Step 3 — Dependencies install karo
VS Code terminal mein (Ctrl + `):
```
npm install
```

### Step 4 — Dev server start karo
```
npm run dev
```

Browser mein open hoga: **http://localhost:5173**

---

## 📁 Project Structure

```
quickrevise/
├── index.html
├── package.json
├── vite.config.js
└── src/
    ├── main.jsx          ← Entry point
    ├── App.jsx           ← Routes
    ├── styles/
    │   └── global.css    ← Global CSS variables & utilities
    ├── data/
    │   └── index.js      ← All data (formulas, PYQs, blogs, quiz)
    ├── components/
    │   ├── Navbar.jsx
    │   ├── Navbar.module.css
    │   ├── Footer.jsx
    │   ├── Footer.module.css
    │   └── Toast.jsx     ← Toast notification context
    └── pages/
        ├── Home.jsx + Home.module.css
        ├── Revision.jsx + Revision.module.css
        ├── Quiz.jsx + Quiz.module.css
        ├── Progress.jsx + Progress.module.css
        ├── PYQ.jsx + PYQ.module.css
        ├── Blog.jsx + Blog.module.css
        ├── BlogPost.jsx + BlogPost.module.css
        └── Admin.jsx + Admin.module.css
```

---

## 📄 Pages

| Route | Page |
|-------|------|
| `/` | Home — Hero, subjects, blog preview |
| `/revision` | Formula cards with topic sidebar |
| `/quiz` | MCQ quiz with reveal answer |
| `/progress` | Progress tracking dashboard |
| `/pyq` | Previous Year Questions |
| `/blog` | Blog list with categories |
| `/blog/:id` | Blog post detail |
| `/admin` | Admin panel — manage blogs, formulas, PYQs |

---

## ➕ Blog Post Add Karna

`src/data/index.js` mein `BLOG_POSTS` array mein naya object add karo:

```js
{
  id: 6,              // unique number
  featured: false,
  title: 'Your Title',
  excerpt: 'Short description',
  category: 'concepts', // concepts | strategy | maths | resources | experience
  categoryLabel: 'Concepts',
  emoji: '🔥',
  author: 'Tushar Kant',
  authorColor: '#3b82f6',
  authorInitials: 'TK',
  role: 'Admin',
  date: 'Mar 10, 2026',
  readTime: '5 min read',
  tags: ['GATE', 'CS'],
  content: `<p>Your HTML content here.</p>`
}
```

---

## 🔧 Backend Connect Karna (Spring Boot)

Admin panel → Settings tab mein API URL set karo: `http://localhost:8080`

JWT token paste karo, phir "Test Connection" click karo.

See `QuickRevise_Documentation.md` for full API endpoints.

---

## 🏗️ Build for Production

```
npm run build
```

Output: `dist/` folder — GitHub Pages ya Netlify pe deploy karo.

### GitHub Pages Deploy:
```
npm install -D gh-pages
npx gh-pages -d dist
```

---

Made with ♥ by **Tushar Kant**
