# YojanaCheck – Welfare Scheme & Subsidy Eligibility Checker

A web platform to help Indian citizens discover government welfare schemes they are eligible for based on their personal details.

---

## 📸 Features

- **30+ Central Government Schemes** across 5 categories
- Categories: Education, Agriculture, Health, Housing, Finance
- Rule-based eligibility matching (gender, age, income, occupation, category, education)
- Direct links to official government application portals
- Clean, accessible UI designed for rural and low-income users

---

## 🚀 Run Locally (VS Code)

### Step 1 — Prerequisites

Make sure you have **Node.js** installed.
- Download from: https://nodejs.org (choose the LTS version)
- After installing, confirm by opening a terminal and running:
  ```
  node -v
  npm -v
  ```

### Step 2 — Open in VS Code

1. Extract / clone the project folder
2. Open VS Code → **File → Open Folder** → select `welfare-checker`

### Step 3 — Install Dependencies

Open the integrated terminal in VS Code:
- Press `` Ctrl + ` `` (backtick) to open terminal

Then run:
```bash
npm install
```
This installs Express. Takes about 30 seconds.

### Step 4 — Start the Server

```bash
npm start
```

You should see:
```
✅  Welfare Checker running at: http://localhost:3000
```

### Step 5 — Open in Browser

Go to: **http://localhost:3000**

The app is now live! 🎉

---

## 🔧 Development Mode (Auto-Restart)

For development, use `nodemon` which auto-restarts on file changes:

```bash
npm run dev
```

> If `nodemon` is not found, install it globally:
> ```bash
> npm install -g nodemon
> ```

---

## 📂 Project Structure

```
welfare-checker/
├── server.js              ← Express backend server
├── package.json           ← Project config & dependencies
├── data/
│   └── schemes.js         ← All 30+ schemes + eligibility logic
├── public/
│   ├── index.html         ← Main HTML page
│   ├── css/
│   │   └── style.css      ← All styles
│   └── js/
│       └── app.js         ← Frontend JavaScript logic
└── README.md
```

---

## 🌐 Push to GitHub

### Step 1 — Create a GitHub account
If you don't have one: https://github.com

### Step 2 — Create a new repository
1. Go to https://github.com/new
2. Name it: `welfare-eligibility-checker`
3. Set to **Public**
4. **Do NOT** check "Add a README" (we already have one)
5. Click **Create repository**

### Step 3 — Initialize Git and push

In your VS Code terminal (inside the project folder):

```bash
git init
git add .
git commit -m "Initial commit: Welfare Scheme Eligibility Checker"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/welfare-eligibility-checker.git
git push -u origin main
```

> Replace `YOUR_USERNAME` with your actual GitHub username.

### Step 4 — Verify
Go to `https://github.com/YOUR_USERNAME/welfare-eligibility-checker` — your code should be there!

---

## 🔌 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| `POST` | `/api/check-eligibility` | Returns matching schemes |
| `GET`  | `/api/schemes` | Returns all schemes (for reference) |

### POST `/api/check-eligibility`

**Request body:**
```json
{
  "gender": "female",
  "age": 24,
  "income": 120000,
  "occupation": "student",
  "category": "sc",
  "education": "higher_secondary"
}
```

**Response:**
```json
{
  "total": 8,
  "schemes": {
    "Education": [...],
    "Health": [...],
    "Finance": [...]
  }
}
```

### Valid field values

| Field | Values |
|-------|--------|
| `gender` | `male`, `female`, `other` |
| `occupation` | `farmer`, `student`, `daily_wage`, `self_employed`, `artisan`, `private_employee`, `govt_employee`, `unemployed` |
| `category` | `general`, `obc`, `sc`, `st`, `minority` |
| `education` | `none`, `primary`, `middle`, `secondary`, `higher_secondary`, `graduate`, `post_graduate` |

---

## 🏛️ Schemes Covered

| Category | Schemes |
|----------|---------|
| Education | Post Matric Scholarship (SC), Pre-Matric Scholarship (SC/ST), NMMS, Beti Bachao Beti Padhao, Sukanya Samriddhi, Dr. Ambedkar Scholarship, Vidya Lakshmi |
| Agriculture | PM-KISAN, PMFBY (Crop Insurance), Kisan Credit Card, PMKSY, PM Kisan Maandhan, eNAM |
| Health | Ayushman Bharat PM-JAY, JSY, PMMVY, Anemia Mukt Bharat, NMHP, PMSMA |
| Housing | PMAY-Gramin, PMAY-Urban, Deen Dayal Antyodaya Yojana |
| Finance | PM Jan Dhan Yojana, PM Mudra Yojana, Stand-Up India, NSAP, MGNREGS, PMJJBY, PMSBY, Atal Pension Yojana |

---

## 📌 Notes

- All eligibility criteria are simplified proxies based on official scheme guidelines
- Income figures are annual family income in Indian Rupees
- Always verify current criteria on official government portals before applying
- No user data is stored or transmitted anywhere

---

*Built for social impact · India*
