# 📝 Notes & Tags Manager

A full-stack Notes app with a FastAPI backend (file-based JSON storage) and a React frontend.

---

## Project Structure

```
notes-app/
├── backend/
│   ├── main.py          ← FastAPI app + all endpoints
│   ├── models.py        ← Pydantic data models
│   ├── repository.py    ← File-based CRUD with atomic writes
│   ├── requirements.txt ← Python dependencies
│   └── notes.json       ← Created automatically on first run
│
├── frontend/
│   ├── src/
│   │   ├── App.jsx                   ← Main app component
│   │   ├── api.js                    ← API service layer
│   │   ├── index.css                 ← Global styles
│   │   ├── main.jsx                  ← React entry point
│   │   └── components/
│   │       ├── NoteCard.jsx          ← Note display card
│   │       ├── NoteModal.jsx         ← Create/Edit modal
│   │       └── SearchBar.jsx         ← Search & filter bar
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
│
├── setup.bat            ← One-click setup for Windows
├── setup.sh             ← One-click setup for Mac/Linux
└── README.md
```

---

## Prerequisites

Install these before running the project:

| Tool | Version | Download |
|------|---------|----------|
| Python | 3.9+ | https://www.python.org/downloads/ |
| Node.js | 18+ | https://nodejs.org/ |
| VS Code | Latest | https://code.visualstudio.com/ |

---

## Step-by-Step: Running in VS Code

### Step 1 — Open the project

1. Open **VS Code**
2. Go to **File → Open Folder**
3. Select the `notes-app` folder
4. Click **Open**

---

### Step 2 — Install Recommended VS Code Extensions

Press `Ctrl+Shift+X` (Extensions panel) and install:
- **Python** (by Microsoft)
- **ES7+ React/Redux/React-Native snippets**
- **Prettier - Code formatter** *(optional)*

---

### Step 3 — Set Up the Backend

Open the integrated terminal: **Terminal → New Terminal** (`Ctrl+` `` ` ``)

**On Windows:**
```bash
cd backend
python -m venv venv
venv\Scripts\activate
pip install -r requirements.txt
```

**On Mac/Linux:**
```bash
cd backend
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt
```

You should see packages installing. When done, your prompt shows `(venv)`.

---

### Step 4 — Start the Backend Server

While still in the `backend` folder (with venv active):

```bash
uvicorn main:app --reload
```

You should see:
```
INFO:     Uvicorn running on http://127.0.0.1:8000 (Press CTRL+C to quit)
INFO:     Started reloader process
```

✅ Backend is running. Keep this terminal open.

> **Test it:** Open http://localhost:8000/docs in your browser — you'll see the interactive Swagger API docs.

---

### Step 5 — Set Up the Frontend (New Terminal)

Click the **+** icon in the terminal panel to open a **second terminal**.

```bash
cd frontend
npm install
```

This installs React, Vite, and other dependencies.

---

### Step 6 — Start the Frontend Dev Server

```bash
npm run dev
```

You should see:
```
  VITE v5.x.x  ready in xxx ms

  ➜  Local:   http://localhost:5173/
```

✅ Frontend is running.

---

### Step 7 — Open the App

Open your browser and go to: **http://localhost:5173**

You'll see the Notes & Tags Manager UI ready to use!

---

## Using the App

| Action | How |
|--------|-----|
| **Create a note** | Click **+ New Note**, fill in title, content, tags → **Create Note** |
| **Edit a note** | Click the ✏️ icon on any card |
| **Delete a note** | Click the 🗑️ icon (confirms before deleting) |
| **Search by keyword** | Type in the "Search by keyword" box |
| **Filter by tag** | Type in the "Filter by tag" box OR click any tag on a card |
| **Clear filters** | Click the **Clear** button |

---

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/notes` | Get all notes |
| `POST` | `/notes` | Create a note |
| `GET` | `/notes/{id}` | Get a single note |
| `PUT` | `/notes/{id}` | Update a note |
| `DELETE` | `/notes/{id}` | Delete a note |
| `GET` | `/notes/search?tag=&keyword=` | Search notes |

Full interactive docs: **http://localhost:8000/docs**

---

## Troubleshooting

**`python` not found on Windows?**
Try `python3` or `py` instead.

**`pip install` fails?**
Make sure the venv is activated — your prompt should show `(venv)`.

**Frontend shows "Could not connect to server"?**
Make sure the backend is running on port 8000 before using the frontend.

**Port 8000 already in use?**
```bash
uvicorn main:app --reload --port 8001
```
Then update `frontend/src/api.js` — change `localhost:8000` to `localhost:8001`.

**`npm install` fails?**
Ensure Node.js 18+ is installed: `node --version`

---

## Data Storage

Notes are saved to `backend/notes.json` automatically. The file is created on first run.

The repository layer uses:
- **File locking** (shared locks for reads, exclusive for writes)
- **Atomic writes** (write to `.tmp` file, then rename) to prevent corruption
