# ShikhoBangladesh (শিখোবাংলাদেশ) - Modern Learning Management System

**ShikhoBangladesh** is a state-of-the-art Learning Management System (LMS) designed to empower learners in Bangladesh. Built with a robust **Django** backend and a dynamic **React** frontend, it features a premium "Liquid Glass" UI, complete with **Bi-lingual Support (Bangla & English)** and a visually stunning dark-mode inspired aesthetic.

## 🚀 Features

-   **🇧🇩 Multi-language Support**: Full support for Bangla and English with instant language toggling.
-   **Authentication & Security**: Secure JWT-based authentication with role-based access control (Student, Instructor, Admin).
-   **Course Management**:
    -   Browse available courses with **real-time search and filtering**.
    -   Detailed course views with enrollment capabilities.
    -   Instructor tools for creating and editing courses.
-   **User Dashboard**: Personalized dashboard showing enrolled courses and progress.
-   **Modern UI/UX**:
    -   **Liquid Glass** morphism design system.
    -   **Responsive Navbar** with dynamic visibility adjustments.
    -   Smooth page transitions (SPA feel) using Framer Motion.
    -   Global notifications (Toasts).

## 🛠️ Tech Stack

### Frontend
-   **Framework**: React (Vite)
-   **Styling**: Tailwind CSS (Custom Theme: `#0066ff` Primary, `#ff9900` Secondary)
-   **Internationalization**: `i18next`, `react-i18next`
-   **Icons**: Lucide React
-   **Animations**: Framer Motion & Custom CSS Keyframes
-   **State Management**: React Context API

### Backend
-   **Framework**: Django & Django REST Framework (DRF)
-   **Database**: SQLite (Development)
-   **Authentication**: Simple JWT
-   **CORS**: Django CORS Headers

## 📸 Screenshots

### Home Page (Bangla)
![Home Screen](./screenshots/home.png)

### Course Catalog with Search
![Course Catalog](./screenshots/courses.png)

### Secure Login
![Login Screen](./screenshots/login.png)

### Student Dashboard
![Dashboard](./screenshots/dashboard.png)

## 🏗️ Setup Instructions

### Prerequisites
-   Node.js (v16+)
-   Python (v3.8+)

### 1. Backend Setup
```bash
# Navigate to project root
cd LMS02

# Create virtual environment
python -m venv venv

# Activate virtual environment
# Windows:
.\venv\Scripts\activate
# Mac/Linux:
# source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Run migrations
python manage.py migrate

# Start server
python manage.py runserver
```

### 2. Frontend Setup
```bash
# Navigate to frontend directory
cd frontend

# Install dependencies
npm install

# Start development server
npm run dev
```

The application will be available at `http://localhost:5173`.

---

© 2025 ShikhoBangladesh. All rights reserved.
