# WiT - Wedding Invitation Technology

<p align="center">
  <img src="logo.png" alt="WiT Logo" width="120" />
</p>

Plan moves better when structure and calm take turns. Block planning noise and find your rhythm with **WiT** -- a premium, interactive wedding orchestration platform built with a high-end web 3D/interactive stack featuring a **Premium Cartoon Design System** and immersive guest experiences.

---

## Tech Stack

| Layer | Technologies | Key Libraries / Features |
| :--- | :--- | :--- |
| **Frontend** | React 19, Vite 8, TypeScript, CSS Custom Variables | Three.js, React Three Fiber (R3F), `@react-three/drei`, Framer Motion, Zustand, Lucide React |
| **Backend** | NestJS 11, Node.js, TypeScript | TypeORM, Passport JWT (Authentication), Multer (File Upload), Class Validator |
| **Database** | MySQL | Auto-synchronized entities (TypeORM) |

---

## Architecture

```
                 [ React / Vite Frontend ]  ->  Port 5173
                          |
                          v (Vite Proxy -> /api/*)
                 [ NestJS Backend Server ]  ->  Port 3000
                          |
                     +----+----+
                     v         v
                [ MySQL DB ] [ Local FS ]
                (Port 3306)  (Uploads)
```

---

## Key Features

### Guest Portal (`/invite/:token`)
- **3D Wax Seal Unboxing Intro**: Animated wax seal opening experience with confetti particle burst.
- **3D Cell-Shaded Cartoon Gift Box**: Three.js 3D box with `MeshToonMaterial` and black outline strokes.
- **3D Royal Enamel Couple Name Plaque**: Ivory and gold 3D plaque with couple name display.
- **Real-Time Countdown Timer**: Live ticking countdown to the wedding date with pop number animations.
- **Staggered Text Fade-In Animations**: Smooth entrance animations on greeting text and headings.
- **Segmented RSVP**: Guests only see the specific events they are invited to.
- **Dynamic Event Timeline with Live Status**: Real-time "HAPPENING NOW" and "UP NEXT" badges on event cards.
- **Digital Gift Registry with Wishing Notes**: Banking QR codes with copy-to-clipboard and a digital wishing envelope note form.
- **Audio Guestbook**: In-browser voice recorder for audio messages.
- **Media Gallery Hub**: Drag-and-drop photo/video upload zone.
- **Interactive Venue Map**: OpenStreetMap with Google Maps and Grab deep links.
- **Seating Finder**: Guests can search their name to find their assigned table and seat mates.
- **Love Story & Pre-Wedding Album Gallery**: 3D polaroid photo cards with album tabs, like reactions, and full-screen lightbox viewer.
- **Couple Announcements & Love Cheers**: Live pinned couple notices and interactive guest reaction wall.
- **Premium Cartoon Design System**: All overlays styled with `3.5px solid #1C1917` borders, `6px 6px 0px #1C1917` offset shadows, warm cream/gold/coral palette.

### Couple's Dashboard (`/dashboard`)
- **Wedding Overview & Plan Builder**: Interactive 2D floorplan canvas with drag-and-drop venue elements, preset templates, and 1-click printable export report.
- **Guest Manager**: Full CRUD with search, unique invite link generation, and ang pao tracking.
- **Event Manager**: Multi-event scheduling with GPS coordinates, map picker, custom order, and category colors.
- **Budget Tracker**: Budget categorization, payment statuses, vendor tracking, and per-head cost.
- **Interactive Seating Chart**: Drag-and-drop table builder with guest assignment.
- **Live Announcement Board**: Push text notices directly to the guest portal.
- **Love Story Albums Manager**: Create and manage pre-wedding photo albums and love stories displayed to guests.
- **Media Gallery**: Photo uploads grid and audio guestbook player.
- **Payment Setup**: Banking QR code and gateway configuration.
- **Wedding Settings**: Edit wedding title, couple names, date, venue, budget cap, and cover image after creation.
- **Smart Auto-Hiding Navbar**: Hides on scroll down, reveals on scroll up.

### Landing Page
- **Pink Theme Design**: Blush pink canvas (`#FFF0F5`), bubblegum pink CTA buttons (`#FF5376`).
- **Animated Floating Pink Blobs**: Slow-drifting background decoration.
- **3D Purple Titanium iPhone Mockup**: Apple Deep Purple finish with pitch black camera and Dynamic Island.
- **2D Cartoon Logo**: Neobrutalist branded logo across all pages.
- **Founder Portrait Section**: 3D cartoon badge frame with founder photo.

---

## Setup & Installation

### Prerequisites
- **Node.js**: v18+ required
- **MySQL**: Local MySQL server running on port `3306`

### 1. Database Setup
```sql
CREATE DATABASE wedding_platform CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

### 2. Environment Variables
```bash
cp backend/.env.example backend/.env
```
Configure your `.env`:
```env
DB_HOST=localhost
DB_PORT=3306
DB_USER=your_mysql_user
DB_PASS=your_mysql_password
DB_NAME=wedding_platform
JWT_SECRET=some_jwt_random_secret_string
JWT_EXPIRATION=7d
PORT=3000
UPLOAD_DIR=./uploads
```

### 3. Install Dependencies
```bash
npm run install:all
```

### 4. Run the Project
```bash
npm run dev:all
```
- **Frontend**: http://localhost:5173
- **Backend API**: http://localhost:3000
- **MySQL**: localhost:3306

---

## Repository Structure

```text
WiT-V2/
+-- backend/
|   +-- src/
|   |   +-- announcement/     # Live dashboard announcements
|   |   +-- auth/             # Authentication & JWT strategy
|   |   +-- budget/           # Budget & payment backend services
|   |   +-- entities/         # TypeORM MySQL entities
|   |   +-- event/            # Wedding schedule events management
|   |   +-- guest/            # Guest list, RSVPs, invite links
|   |   +-- media/            # Image uploads & Audio Guestbook
|   |   +-- payment-qr/       # Digital banking QR setup
|   |   +-- rsvp/             # Public Guest RSVP submission
|   |   +-- seating/          # Table layout and seat assignment
|   |   +-- wedding/          # Core wedding metadata and statistics
|   |   +-- main.ts           # NestJS entry point
|   |   +-- app.module.ts     # Main NestJS module
|   +-- package.json
+-- frontend/
|   +-- src/
|   |   +-- components/       # Reusable (3D models, Navbar, Countdown, Canvas)
|   |   +-- pages/
|   |   |   +-- auth/         # Login & Register pages
|   |   |   +-- dashboard/    # Couple dashboard pages & components
|   |   |   +-- guest/        # Guest portal & overlay components
|   |   |   +-- Home.jsx      # Landing page
|   |   +-- services/         # API client service
|   |   +-- store/            # Zustand state management
|   |   +-- App.jsx           # Router & routes
|   |   +-- index.css         # Design system & global styles
|   +-- public/               # Static assets (logo, fonts, 3D models)
|   +-- package.json
+-- package.json              # Root project scripts
+-- README.md
```

---

## API Routes

| Module | Endpoint | Methods | Auth | Description |
| :--- | :--- | :--- | :--- | :--- |
| **Auth** | `/api/auth/register` | `POST` | Public | Register new couple account |
| **Auth** | `/api/auth/login` | `POST` | Public | Login and receive JWT token |
| **Wedding** | `/api/weddings` | `POST` / `GET` | JWT | Manage wedding metadata |
| **Wedding** | `/api/weddings/:id` | `GET` / `PUT` / `DELETE` | JWT | Get, update, or delete a wedding |
| **Wedding** | `/api/weddings/:id/stats` | `GET` | JWT | Dashboard analytics and budgets |
| **Guests** | `/api/weddings/:id/guests` | `POST` / `GET` | JWT | Create and list guests |
| **Guests** | `/api/weddings/:id/guests/:gid` | `PUT` / `DELETE` | JWT | Update or delete a guest |
| **Events** | `/api/weddings/:id/events` | `POST` / `GET` | JWT | Create and list events |
| **Events** | `/api/weddings/:id/events/:eid` | `PUT` / `DELETE` | JWT | Update or delete an event |
| **RSVP** | `/api/rsvp/:token` | `GET` / `POST` | Public | Fetch portal data / Submit RSVP |
| **Budget** | `/api/weddings/:id/budget` | `POST` / `GET` / `PUT` / `DELETE` | JWT | Budget item management |
| **Seating** | `/api/weddings/:id/seating` | `POST` / `GET` / `PUT` / `DELETE` | JWT | Table layout management |
| **Media** | `/api/weddings/:id/media` | `POST` / `GET` | Mixed | Upload/fetch photos and videos |
| **Audio** | `/api/weddings/:id/audio` | `POST` / `GET` | Mixed | Upload/fetch voice messages |
| **Announcements** | `/api/weddings/:id/announcements` | `POST` / `GET` / `DELETE` | JWT | Manage couple announcements |
| **Payments** | `/api/weddings/:id/payment-qr` | `POST` / `GET` / `PUT` / `DELETE` | JWT | Banking QR code configuration |

---

## License

This project is the bracnh of PNML gruop . 
CEO founder by Phanna Phal.
