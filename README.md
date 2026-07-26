# 🏔️ SherpaDesk — Himalayan Expedition & TIMS Permit Portal

[![Full Stack](https://img.shields.io/badge/Full%20Stack-Django%20REST%20%7C%20React%2018-amber.svg?style=for-the-badge&logo=react)](https://github.com/)
[![IFMGA Certified](https://img.shields.io/badge/Certification-IFMGA%20%2F%20Ministry%20of%20Tourism-0F172A.svg?style=for-the-badge&logo=shield)](https://github.com/)
[![Localization](https://img.shields.io/badge/Localization-Bilingual%20(ENG%20%2F%20NEP)-059669.svg?style=for-the-badge&logo=googletranslate)](https://github.com/)
[![License](https://img.shields.io/badge/License-MIT-blue.svg?style=for-the-badge)](LICENSE)

**SherpaDesk** is a state-of-the-art full-stack web application designed to digitalize Himalayan mountaineering expeditions, automate official **TIMS (Trekkers' Information Management System)** permit generation, and connect global climbers with verified **IFMGA-certified Sherpa guides**.

Built with an **editorial alpine luxury aesthetic**, SherpaDesk showcases modern full-stack engineering, combining a robust **Django REST Framework (DRF)** backend with a hyper-responsive, glassmorphic **React + Vite** frontend.

---

## 📸 Platform Gallery

### 🏔️ Expedition Portal & Real-Time Telemetry
![SherpaDesk Portal Preview](screenshots/preview.png)
*The main landing page featuring live high-altitude weather tickers and instant quick-reservation widgets.*

### 🧭 Himalayan Trail Directory
![Himalayan Trail Directory](screenshots/routes.png)
*Interactive route directory displaying Everest Base Camp, Annapurna Circuit, and Manaslu with elevation profiles.*

### 🛡️ IFMGA Certified Sherpa Guide Registry
![Sherpa Guide Registry](screenshots/guides.png)
*Verified profiles of real Himalayan climbing legends with government license counters and language fluency tags.*

### ⚡ TIMS Permit Checkpoint Dashboard
![TIMS Checkpoint Dashboard](screenshots/dashboard.png)
*Climber checkpoint portal managing active reservations with one-click official TIMS Permit Card and fiscal invoice PDF generation.*

---

## 🏛️ System Architecture & Detailed Tech Stack

SherpaDesk is built on a decoupled client-server architecture, communicating via RESTful JSON APIs and automated PDF generation pipelines.

```
┌────────────────────────────────────────────────────────┐       ┌────────────────────────────────────────────────────────┐
│                   FRONTEND SPA                         │       │                   BACKEND API                          │
│                                                        │       │                                                        │
│  React 18  •  Vite  •  Tailwind CSS  •  Lucide Icons    │◄─────►│  Django 5  •  Django REST Framework  •  SQLite 3      │
│  Context API (i18n / Theme / Auth)  •  Axios Networking  │  HTTP │  ReportLab PDF Renderer  •  Custom Model ViewSets   │
└────────────────────────────────────────────────────────┘  REST └────────────────────────────────────────────────────────┘
```

### 🐍 Backend Stack (Python / Django)

* **[Django 5.0+](https://www.djangoproject.com/):** The core Model-View-Template (MVT) web framework providing industrial-grade security, ORM schema abstraction, and automated database migrations.
* **[Django REST Framework (DRF)](https://www.django-rest-framework.org/):** Powers the REST API layer with class-based ModelViewSets, custom serializers (`RouteSerializer`, `GuideSerializer`, `BookingSerializer`, `TIMSPermitSerializer`), and comprehensive request validation.
* **Relational Database Schema (SQLite3 / PostgreSQL Ready):**
  * Fully normalized relational model linking `TrekkingRoute`, `SherpaGuide`, `Booking`, and `TIMSPermit`.
  * Cascading relationships ensuring atomic reservation states and automatic permit revocation upon booking cancellation.
* **Automated PDF Generator (`ReportLab`):**
  * Custom server-side PDF drawing engine that generates government-styled **TIMS Trekking Permits** and fiscal invoices on the fly.
  * Implements QR verification codes, IFMGA watermark seals, and dynamic climber metadata embedding.
* **Cross-Origin Resource Sharing (`django-cors-headers`):** Securely configured middleware enabling seamless cross-port client communication during development and production deployments.
* **Custom Management Commands:** Includes an automated database seeder (`python manage.py seed_data`) that populates the portal with authentic Himalayan trekking routes and verified Sherpa legends.

---

### ⚛️ Frontend Stack (JavaScript / React / Vite)

* **[React 18](https://react.dev/):** Built entirely with functional components and modern React Hooks (`useState`, `useEffect`, `useContext`, `useCallback`, `useMemo`) for predictable state management and high-performance rendering.
* **[Vite Tooling](https://vitejs.dev/):** Ultra-fast frontend development server and bundler providing sub-second Hot Module Replacement (HMR) and optimized static asset compilation.
* **Hybrid Styling Engine (Tailwind CSS + Vanilla CSS Variables):**
  * Implements custom design tokens and Swiss/editorial typography without generic UI boilerplate.
  * Features advanced glassmorphism (`backdrop-blur-xl`, subtle border gradients), interactive card overlays, and smooth micro-animations.
* **Dynamic i18n Localization Engine (`LanguageContext`):**
  * Built-in client-side translation engine supporting instant zero-reload toggling between **English (ENG 🇺🇸)** and **Nepali (NEP 🇳🇵)** across all navigation links, modal forms, and telemetry tickers.
* **[Axios Networking Client](https://axios-http.com/):** Centralized HTTP client managing asynchronous API communication, error boundaries, and response interceptors.
* **[React Router DOM v6](https://reactrouter.com/):** Client-side routing enabling smooth transitions between the Expedition Portal, Trail Directory, Guide Registry, and Climber Checkpoint Dashboard.
* **[Lucide React](https://lucide.dev/):** Lightweight, consistent vector iconography tailored for alpine navigation and telemetry indicators.

---

## ✨ Key Platform Features

1. 🏔️ **Interactive Trail Directory (`/routes`)**
   * Filter and explore world-renowned trekking routes including **Everest Base Camp**, **Annapurna Circuit**, **Manaslu Circuit**, and **Langtang Valley**.
   * Real-time metrics displaying altitude ceilings, trek durations, IFMGA difficulty ratings, and required permits.

2. 🛡️ **IFMGA Certified Sherpa Registry (`/guides`)**
   * Curated profiles of real Himalayan mountaineering legends (**Ang Dorje Sherpa**, **Kami Rita Sherpa**, **Lhakpa Sherpa**, **Pasang Lhamu Sherpa**).
   * Verified government license tracking, summit milestone counters, language fluency tags, and direct guide booking integration.

3. ⚡ **Instant TIMS Permit Checkpoint (`/dashboard`)**
   * Full-stack booking workflow: climbers submit passport details, trek dates, and guide selections to instantly generate an official database reservation.
   * **One-Click Permit & Invoice Downloads:** Direct HTTP trigger to backend PDF endpoints that generate and download custom-styled TIMS Trekking Permit Cards and tax invoices.

4. 📡 **Live High-Altitude Telemetry Ticker**
   * Scrolling atmospheric telemetry bar displaying real-time simulated base camp temperatures and wind speeds across major Himalayan peaks.

5. 🌓 **Dark Mode & Alpine Light Theme**
   * High-contrast dark mode optimized for low-light expedition planning, seamlessly transitioning to a crisp alpine snow light theme.

---

## 🚀 Local Development Setup

Follow these steps to run the full-stack SherpaDesk environment on your local machine.

### Prerequisites
* **Python 3.10+**
* **Node.js 18+** & **npm**
* **Git**

### 1. Clone the Repository
```bash
git clone https://github.com/MilanXrestha/sherpa_desk.git
cd sherpa_desk
```

### 2. Backend Setup (Django API)
Open a terminal and configure the Python backend:

```bash
# Navigate to backend directory
cd backend

# Create and activate a virtual environment
python3 -m venv venv
source venv/bin/activate  # On Windows use: venv\Scripts\activate

# Install Python dependencies
pip install -r requirements.txt

# Run database migrations
python manage.py migrate

# Seed the database with authentic routes & Sherpa guides
python manage.py seed_data

# Start the Django development server
python manage.py runserver 8000
```
*The Django REST API will now be active at `http://localhost:8000/api/`.*

### 3. Frontend Setup (React SPA)
Open a **new terminal window** and configure the Vite frontend:

```bash
# Navigate to frontend directory
cd frontend

# Install Node dependencies
npm install

# Start the Vite development server
npm run dev
```
*The SherpaDesk web application will now be running at `http://localhost:5174/` (or port `5173`).*

---

## 📡 REST API Endpoints Reference

| HTTP Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/api/routes/` | Retrieve all active trekking routes with elevation and pricing metadata |
| `GET` | `/api/routes/<id>/` | Retrieve specific route details |
| `GET` | `/api/guides/` | Retrieve all verified IFMGA Sherpa guides and summit credentials |
| `GET` | `/api/guides/<id>/` | Retrieve specific guide details |
| `GET` | `/api/bookings/` | Retrieve all active climber reservations and TIMS permit statuses |
| `POST` | `/api/bookings/` | Create a new expedition booking and generate an atomic TIMS permit |
| `DELETE` | `/api/bookings/<id>/` | Revoke a TIMS permit and cancel the reservation |
| `GET` | `/api/bookings/<id>/download_permit/` | Generate and download the official TIMS Trekking Permit PDF |
| `GET` | `/api/bookings/<id>/download_invoice/` | Generate and download the official fiscal reservation invoice PDF |

---

## 👨‍💻 Author & Portfolio Note

Developed as a showcase of full-stack software engineering proficiency, emphasizing clean REST API design, relational database modeling, seamless frontend-backend integration, and premium UI/UX design standards.

---
*Dedicated to the Sherpa community and the legendary climbers of the Nepal Himalayas.* 🇳🇵🏔️
