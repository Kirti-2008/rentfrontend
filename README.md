# 🏠 RentFinder — AI-Powered Flat Recommendation App

A React + Tailwind CSS frontend that calls your ML model deployed on Render to recommend flats.

---

## 📁 Folder Structure

```
rent-finder/
├── index.html                  ← App entry HTML
├── vite.config.js              ← Vite build config
├── tailwind.config.js          ← Tailwind + custom theme
├── postcss.config.js           ← PostCSS for Tailwind
├── package.json                ← Dependencies
└── src/
    ├── main.jsx                ← React root mount
    ├── App.jsx                 ← Router setup (2 routes)
    ├── index.css               ← Global styles + Tailwind directives
    ├── services/
    │   └── api.js              ← Axios call to Render API
    ├── components/
    │   ├── Navbar.jsx          ← Top navigation bar
    │   └── FlatCard.jsx        ← Individual flat result card
    └── pages/
        ├── HomePage.jsx        ← Search form (/)
        └── ResultsPage.jsx     ← Results display (/results)
```

---

## 🚀 Setup & Run

### Step 1 — Prerequisites
Make sure you have **Node.js 18+** installed.
```bash
node -v   # should be v18 or higher
```

### Step 2 — Create the project folder & copy files
Place all files as shown in the folder structure above.

### Step 3 — Install dependencies
```bash
cd rent-finder
npm install
```

This installs:
| Package | Purpose |
|---|---|
| `react`, `react-dom` | Core React |
| `react-router-dom` | Client-side routing (Home ↔ Results) |
| `axios` | HTTP requests to the Render API |
| `vite` + `@vitejs/plugin-react` | Fast dev server & build tool |
| `tailwindcss`, `autoprefixer`, `postcss` | Utility CSS framework |

### Step 4 — Start the dev server
```bash
npm run dev
```

Open → **http://localhost:5173**

### Step 5 — Build for production
```bash
npm run build       # outputs to /dist
npm run preview     # preview the production build locally
```

---

## 🔌 API Configuration

The API URL is in `src/services/api.js`:
```js
const API_URL = 'https://rent-model-training.onrender.com/recommend'
```

Change it there if your endpoint changes.

> **⚠️ Note:** Render free-tier servers sleep after inactivity.  
> The first request may take 20–30 seconds to wake up. A timeout message will appear — just retry.

---

## 🎯 How It Works

1. User fills the form on **HomePage** (`/`) and clicks **Predict Flats**
2. `api.js` sends a POST request with the form data to the Render ML model
3. The model returns `{ flats: [...] }`
4. React Router navigates to **ResultsPage** (`/results`) passing the flats as route state
5. ResultsPage shows sortable/filterable flat cards with rent stats

---

## ✏️ Customization

- **Add more cities**: Edit the `CITIES` array in `HomePage.jsx`
- **Change accent color**: Update `brand` colors in `tailwind.config.js`
- **Add more sort options**: Edit `SORT_OPTIONS` in `ResultsPage.jsx`
