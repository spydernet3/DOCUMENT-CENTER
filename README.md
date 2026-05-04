# 📄 DOCUMENT CENTER

A lightweight, fast, and secure document tracking web application built using **Google Apps Script + HTML (SPA)**.
Designed for managing categorized documents, tracking progress, and maintaining status efficiently.

---

# 🚀 Project Overview

Document Center is a **single-user web app** that allows you to:

* Create categories and subcategories
* Add and manage documents
* Track document status (Done / Pending / Unavailable)
* View live dashboard summaries
* Store data securely using Google Apps Script backend

---

# 🧠 Core Features

## 📊 Dashboard

* Real-time summary of:

  * ✔ Completed
  * ✖ Unavailable
  * ⏳ Pending
* Grouped pending items view

## 📂 Category Management

* Create main titles (categories)
* Add subcategories
* Delete categories and sub-items

## 📝 Document Tracker

* Add documents under subcategories
* Edit document names
* Delete documents
* Track status using 3-state system:

  * ✔ Done
  * ✖ Unavailable
  * ⏳ Pending

## ⚡ Smart Sync System

* Debounced saving (prevents data loss)
* Real-time sync status indicator
* Error handling for failed saves

---

# 🏗️ Tech Stack

| Layer    | Technology                           |
| -------- | ------------------------------------ |
| Frontend | HTML, CSS, Vanilla JavaScript        |
| Backend  | Google Apps Script                   |
| Storage  | PropertiesService (ScriptProperties) |
| UI Style | Glassmorphism Design                 |
| Hosting  | Google Apps Script Web App           |

---

# ⚙️ Architecture

```
Client (Browser)
   ↓
Google Apps Script (Web App)
   ↓
ScriptProperties (JSON Storage)
```

---

# 📁 Project Structure

```
/project
 ├── Code.gs        # Backend logic
 └── Index.html     # Frontend UI + JS
```

---

# 🔧 Installation & Deployment

## 1️⃣ Create Apps Script Project

* Go to: https://script.google.com
* Create new project

## 2️⃣ Add Files

* Create `Code.gs`
* Create `Index.html`

## 3️⃣ Paste Code

* Add backend code in `Code.gs`
* Add frontend code in `Index.html`

## 4️⃣ Deploy Web App

* Click **Deploy → New Deployment**

* Select:

  * Type: Web App
  * Execute as: **Me**
  * Access: **Anyone**

* Click **Deploy**

* Copy the generated URL

---

# 🌐 Usage

1. Open deployed URL
2. Create categories
3. Add subcategories
4. Add documents
5. Track progress in dashboard

---

# ⚡ Performance Optimizations

* Debounce-based saving system
* Reduced unnecessary DOM re-renders
* Lightweight UI rendering
* Efficient data structure

---

# 🔐 Security Features

* XSS protection using HTML escaping
* Safe event handling using JSON.stringify
* Controlled data access via Apps Script backend

---

# 🧠 Data Model

```json
{
  "categories": {
    "Category Name": ["Sub1", "Sub2"]
  },
  "tracker": [
    {
      "id": "uuid",
      "main": "Category",
      "sub": "Sub",
      "name": "Document Name",
      "checked": false,
      "unav": false
    }
  ]
}
```

---

# ⚠️ Limitations

* Storage limited by Apps Script Properties (~few hundred KB)
* Single-user only (no authentication system)
* No offline support
* No real-time multi-device sync

---

# 🚀 Future Improvements

* Google Sheets / Firebase integration (unlimited storage)
* Multi-user authentication system
* Search and filter functionality
* Export / Import data (JSON backup)
* Progressive Web App (PWA) support

---

# 📊 Pros & Cons

## ✅ Pros

* Simple and lightweight
* No external dependencies
* Easy deployment
* Secure client-side rendering
* Fast performance
* Clean UI/UX
* Fully customizable
* Runs entirely on Google ecosystem

## ❌ Cons

* Storage limitation
* No multi-user support
* Not scalable for large datasets
* Requires manual deployment updates

---

# 📌 Best Use Cases

* Personal document tracking
* Study material organization
* Certificate tracking
* Task-based document management
* Small-scale record keeping

---

# ❓ FAQ

### Q1: Is data stored locally?

No — data is stored in Google Apps Script backend.

### Q2: Can multiple users use this?

Not safely — designed for single-user.

### Q3: Will data be lost?

No — debounce + server sync ensures reliability.

### Q4: Can I scale this?

Yes — upgrade backend to Firebase or Google Sheets.

---

# 🧠 Mind Map (Concept Overview)

```
DOCUMENT CENTER
 ├── Dashboard
 │    ├── Summary
 │    └── Pending View
 │
 ├── Categories
 │    ├── Main
 │    └── Sub
 │
 ├── Documents
 │    ├── Add / Edit / Delete
 │    └── Status Tracking
 │
 ├── Sync System
 │    ├── Debounce
 │    └── Server Save
 │
 └── Backend
      └── Apps Script Storage
```

---

# 📄 License

This project is free to use for personal and educational purposes.

---

# 🙌 Author

Developed as a lightweight document tracking solution using Google Apps Script.

---
