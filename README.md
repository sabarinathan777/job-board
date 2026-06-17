# Remote Job Portal

A modern **Remote Job Portal** built with **React**, **Vite**, **React Router**, **React Query**, **Zustand**, and **Tailwind CSS**. The application allows users to browse remote jobs, view job details, save favorite jobs, and simulate posting new jobs with form validation.

---

## 🚀 Features

* 🔍 Browse remote jobs
* 📄 View detailed job information
* ❤️ Save and remove favorite jobs
* 🔎 Search jobs by keyword
* 🏷️ Filter jobs by category
* 🔐 Simple authentication using Zustand
* 📝 Post a new job with validation
* ⚡ API data fetching with React Query
* 🎨 Responsive UI built with Tailwind CSS
* 🚫 Custom 404 Not Found page

---

## 🛠️ Tech Stack

* React 19
* Vite
* React Router DOM
* Zustand
* TanStack React Query
* Tailwind CSS
* Axios
* JSONPlaceholder (Mock POST API)
* Remotive Jobs API

---

## 📂 Project Structure

```
src/
│
├── api/
│   └── jobs.js
│
├── components/
│   ├── Navbar.jsx
│   ├── JobCard.jsx
│   ├── ProtectedRoute.jsx
│   └── SearchBar.jsx
│
├── hooks/
│   └── useJobFilters.js
│
├── pages/
│   ├── Home.jsx
│   ├── JobList.jsx
│   ├── JobDetail.jsx
│   ├── PostJob.jsx
│   ├── Login.jsx
│   ├── SavedJobs.jsx
│   └── NotFound.jsx
│
├── store/
│   └── authStore.js
│
├── App.jsx
└── main.jsx
```

---

## 📦 Installation

Clone the repository:

```bash
git clone <repository-url>
```

Move into the project folder:

```bash
cd remote-job-portal
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open:

```
http://localhost:5173
```

---

## 📌 Available Pages

| Route     | Description      |
| --------- | ---------------- |
| /         | Home Page        |
| /jobs     | Job Listing Page |
| /jobs/:id | Job Details      |
| /login    | Login Page       |
| /saved    | Saved Jobs       |
| /post-job | Post New Job     |
| *         | 404 Not Found    |

---

## 🔥 State Management

The project uses **Zustand** for lightweight global state management.

Stores include:

* User authentication
* Saved jobs
* Login status

---

## ⚡ Data Fetching

The application uses **TanStack React Query** for:

* Fetching jobs
* Caching API responses
* Mutation for posting jobs
* Loading and error handling

---

## ✅ Form Validation

The **Post Job** page validates:

* Job Title
* Company Name
* Category
* Job Type
* Location
* Salary
* Description

Validation errors are displayed below each field before submission.

---

## 🌐 APIs Used

### Remotive API

Used to fetch remote job listings.

### JSONPlaceholder API

Used to simulate creating a new job using a POST request.

---

## 🚀 Future Enhancement: AI Cover Letter Generator

To make the job application process easier, I plan to integrate an **AI-powered Cover Letter Generator**.

### Workflow

```
User opens Job Detail page
        ↓
Clicks "Generate Cover Letter"
        ↓
A modal opens asking the user to enter a short background
(2–3 lines about skills and experience)
        ↓
The application sends:
- Job Title
- Company Name
- Job Description
- User Background

to an AI model (Claude/OpenAI API)
        ↓
The AI generates a professional, personalized cover letter
        ↓
The generated cover letter is displayed in the modal
        ↓
The user can copy it with one click and use it for job applications
```

### Benefits

* Saves time writing cover letters
* Produces personalized content for each job
* Improves the job application experience
* Demonstrates AI integration in a modern React application

### Planned Tech Stack

* React
* React Query Mutation
* Tailwind CSS Modal
* Claude API (or OpenAI API)
* Streaming API Response
* Copy-to-Clipboard functionality


---

## 👨‍💻 Author

**Sabari Nathan**

Frontend Developer

Skills:

* HTML
* CSS
* JavaScript
* React
* Vue.js
* Tailwind CSS
* Zustand
* React Query
* Quasar Framework

---

## 📄 License

This project is created for learning and portfolio purposes.
