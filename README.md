# Karthik H R | Software Development Engineer (SDE) Portfolio

A premium, recruiter-facing personal portfolio website designed to showcase full-stack engineering expertise, core systems study, and product-minded design decisions.

**Live Site:** [https://karthikhr.vercel.app/](https://karthikhr.vercel.app/)

---

## 🚀 Key Features

* **Interactive Skills Matrix:** A fluidly synced tech stack grid where hovering over a technology highlights the projects utilizing it (and vice versa), illustrating relational full-stack architectures.
* **Deep-Dive Case Study Center:** Custom centered technical reviews outlining real-world architectural decisions, database schemas, API design, challenges, engineering trade-offs, and typical recruiter interview questions.
* **Learning Timeline:** Academic achievements at Bangalore Institute of Technology (CGPA: 8.25/10), core full-stack practice, and current focus areas in AI and Generative AI.
* **Modern Premium Visual Layer:** Engineered using standard `max-w-6xl` container spacing, alternating rhythm sections, code-themed terminal mockups, smooth scroll physics, and dark-on-light accessible contrast tokens (`bg-amber-100 text-amber-800`).
* **100% Mobile Responsive:** All multi-column layouts stack fluidly below the `md` breakpoint.

---

## 🛠️ Technology Stack & Architecture

* **Framework:** [Next.js (App Router)](https://nextjs.org/) + React + TypeScript
* **Styling:** Vanilla Tailwind CSS (v4 configuration)
* **Animations:** Framer Motion (orchestrated exit/entry fades and translations)
* **Scroll Engine:** Lenis Smooth Scroll (integrated client-side provider)
* **Icons:** Lucide React + optimized inline brand SVGs
* **Performance & Safety:** Fully type-safe data components, compiled with Next.js Turbopack compiler, optimized with static page pre-rendering.

---

## 📂 Core Projects Featured

### 1. AI Dynamic Pricing & Demand Forecasting Platform
* **Stack:** React, FastAPI, MongoDB, Docker, Python, TypeScript, XGBoost, Prophet, Scikit-learn, Pandas
* **Overview:** An end-to-end pricing engine combining offline machine learning forecasts and heuristic margins to optimize prices dynamically.

### 2. HireTrack ATS
* **Stack:** React, JavaScript, Node.js, Express.js, MongoDB, JWT, RBAC
* **Overview:** Applicant Tracking System with a nine-stage recruitment pipeline, role-based access control, candidate scorecards, resume uploads, REST APIs, and MongoDB aggregation.

### 3. Job Tracker
* **Stack:** MongoDB, Express.js, React 19, Node.js, Tailwind CSS, JWT
* **Overview:** Job application tracker with JWT authentication, a drag-and-drop Kanban board, analytics aggregation, and search.

### 4. Expense Tracker
* **Stack:** MongoDB, Express.js, React 19, Node.js, JWT, Recharts
* **Overview:** MERN expense manager with protected REST APIs, CRUD operations, monthly analytics, and Recharts visualizations.

---

## 💻 Local Setup & Installation

Follow these steps to run the portfolio website locally on your system:

1. **Clone the Repository:**
   ```bash
   git clone https://github.com/Karthik-hr18/My-Portfolio.git
   cd My-Portfolio
   ```

2. **Install Dependencies:**
   ```bash
   npm install
   ```

3. **Start the Development Server:**
   ```bash
   npm run dev
   ```
   *Open [http://localhost:3000](http://localhost:3000) in your browser to view the hot-reloading development preview.*

4. **Compile Production Build:**
   To test type safety and compile optimized static pages:
   ```bash
   npm run build
   ```

---

## 🌐 Deployment

The site is configured for automatic CI/CD deployment on Vercel, tracking pushes to the `master` and `main` branches.

* **Production URL:** [https://karthikhr.vercel.app/](https://karthikhr.vercel.app/)
* **Platform:** Vercel (Next.js serverless architecture)
