# 🚩 Feature Flag Management System

A full-stack Feature Flag Management System built using **FastAPI**, **React.js**, and **SQLite**. This application enables teams to manage feature flags, assign features, evaluate flags dynamically, and maintain audit logs.

---

## 📌 Project Overview

This project provides a centralized platform for managing feature flags across different environments. It allows administrators to create, update, evaluate, and monitor feature flags with support for rollout strategies and targeting rules.

---

## ✨ Features

- 🚩 Feature Flag CRUD Operations
- 🌍 Environment Management
- 👥 Feature Assignment
- 🎯 User & Group Targeting
- 📊 Percentage Rollout
- 🔄 Environment Overrides
- ⚡ Feature Evaluation API
- 💻 JavaScript SDK Integration
- 📈 Dashboard with Statistics
- 📜 Dynamic Audit Logs

---

## 🛠️ Tech Stack

### Frontend
- React.js
- JavaScript
- HTML
- CSS

### Backend
- FastAPI
- SQLAlchemy
- SQLite
- Pydantic

---

## 📂 Project Structure

```
Feature-Flag-System/
│
├── backend/
│   ├── app/
│   │   ├── models/
│   │   ├── routers/
│   │   ├── schemas/
│   │   └── core/
│   └── main.py
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   └── services/
│
└── README.md
```

---

## 🚀 Modules Implemented

- Feature Flag Management
- Environment Management
- Feature Assignment
- Targeting Rules
- Percentage Rollout
- Environment Override
- Feature Evaluation
- Dashboard
- Audit Logs

---

## ▶️ How to Run

### Backend

```bash
cd backend
pip install -r requirements.txt
uvicorn app.main:app --reload
```

Backend URL

```
http://127.0.0.1:8000
```

Swagger UI

```
http://127.0.0.1:8000/docs
```

---

### Frontend

```bash
cd frontend
npm install
npm run dev
```

Frontend URL

```
http://localhost:5173
```

---

## 📷 Screenshots

Add screenshots of:

- Dashboard
- Feature Flags
- Environment Management
- Evaluation Page
- Feature Assignment
- Audit Logs
- Swagger API

---

## 📄 License

This project is developed for educational and internship purposes.