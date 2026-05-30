# Company Profile CMS

A full-stack Content Management System (CMS) designed for managing company profiles. This project features a robust **Laravel API** backend and a modern **Next.js** frontend.

---

## 🚀 Tech Stack

### Backend
* **Framework**: Laravel (PHP)
* **Database**: MySQL / PostgreSQL
* **API Architecture**: RESTful API with JSON responses
* **Authentication**: Laravel Sanctum / Passport (if applicable)

### Frontend
* **Framework**: Next.js (React, TypeScript)
* **Styling**: Tailwind CSS
* **Routing**: Next.js App Router

---

## 📂 Project Structure

```text
CMS/
├── backend/          # Laravel API backend
└── frontend/         # Next.js frontend application
```

---

## 🛠️ Getting Started & Installation

### 1. Prerequisite
Ensure you have the following installed on your system:
* PHP >= 8.2 & Composer
* Node.js >= 18 & NPM / Yarn
* MySQL Database Server

---

### 2. Backend Setup (Laravel)

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```
2. Install Composer dependencies:
   ```bash
   composer install
   ```
3. Copy the environment configuration file:
   ```bash
   cp .env.example .env
   ```
4. Configure your database settings in the `.env` file:
   ```env
   DB_CONNECTION=mysql
   DB_HOST=127.0.0.1
   DB_PORT=3306
   DB_DATABASE=your_database_name
   DB_USERNAME=your_database_username
   DB_PASSWORD=your_database_password
   ```
5. Generate the application key:
   ```bash
   php artisan key:generate
   ```
6. Run database migrations and seeders:
   ```bash
   php artisan migrate --seed
   ```
7. Start the Laravel development server:
   ```bash
   php artisan serve
   ```
   *The backend will run on `http://127.0.0.1:8000`*

---

### 3. Frontend Setup (Next.js)

1. Navigate to the frontend directory:
   ```bash
   cd ../frontend
   ```
2. Install NPM dependencies:
   ```bash
   npm install
   ```
3. Copy the environment configuration file:
   ```bash
   cp .env.example .env.local
   # or create .env.local manually if it doesn't exist
   ```
4. Set the backend API URL in `.env.local`:
   ```env
   NEXT_PUBLIC_API_URL=http://127.0.0.1:8000/api
   ```
5. Run the frontend development server:
   ```bash
   npm run dev
   ```
   *The frontend will run on `http://localhost:3000`*

---

## 💡 Key Features

* **Admin Dashboard**: Manage your company profile data efficiently.
* **Product Management**: Create, edit, list, and delete products/services.
* **Page Management**: Manage dynamic pages for your company profile website.
* **Service Management**: Display and control company services easily.
