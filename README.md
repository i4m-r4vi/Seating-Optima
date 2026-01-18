# Seating Optima - Academic Seating Optimization Platform

Seating Optima is a modern MERN stack application designed to automate and optimize exam seating arrangements. It features a public student portal for seat searching and a secure administrative dashboard for managing students, classrooms, and exams.

## 🚀 Key Features

- **Public Student Search**: Look up exam room numbers by roll number.
- **Admin Dashboard**: Real-time statistics and quick-access management tools.
- **Automated Allocation**: High-performance algorithm for generating seating plans.
- **Data Management**: Bulk CSV import for students and customizable classroom layouts.
- **Secure Auth**: JWT-based authentication for administrative access.
- **Admin CLI Tool**: Python-based utility for account setup and password recovery.

## 🛠️ Project Structure

```text
Room Alocator/
├── backend/            # Express.js API & MongoDB Models
├── frontend/           # React (Vite) & Tailwind CSS UI
├── admin_tool.py       # Python CLI Management Tool
├── students_sample.csv # Sample data for testing
└── .env                # Environment configurations (not in git)
```

## ⚙️ Installation & Setup

### 1. Backend

```bash
cd backend
npm install
# Create .env file with PORT, MONGO_URI, ADMIN_SECRET_KEY, and JWT_SECRET
npm start
```

### 2. Frontend

```bash
cd frontend
npm install
# Create .env file with VITE_API_URL
npm run dev
```

### 3. Admin Tool

```bash
pip install requests colorama
python admin_tool.py
```

## 📝 Usage

1. **Setup Admin**: Use `python admin_tool.py` to create the initial administrative account.
2. **Import Data**: Log in to the Admin Dashboard and use the **Students** tab to import your `students_sample.csv`.
3. **Configure Rooms**: Set up your exam halls in the **Classrooms** tab.
4. **Schedule Exams**: Add exams in the **Exams** tab.
5. **Generate Plans**: Go to **Allocations**, select your exam and rooms, and generate the seating plan!

## 🔐 Security

- Passwords are hashed using `bcryptjs`.
- Session management via `jsonwebtoken`.
- Protected routes on both Frontend and Backend API.

---

© 2026 SeatingOptima - Built for Academic Excellence
