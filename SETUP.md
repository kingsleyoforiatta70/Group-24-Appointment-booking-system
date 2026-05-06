# BookEase – Setup Guide

## Group 24 | DCIT 307 | University of Ghana

---

## Quick Start (Local Development)

### 1. Database — Free PostgreSQL via Supabase (Recommended)

1. Go to https://supabase.com and create a free account
2. Create a new project (note your password)
3. Go to **Settings → Database → Connection string → URI**
4. Copy the connection string — it looks like:
   `postgresql://postgres:[PASSWORD]@db.xxxx.supabase.co:5432/postgres`
5. Open `server/.env` and replace `DATABASE_URL` with your Supabase URL

### 2. Set Up the Server

```bash
cd server
npm install
npx prisma generate
npx prisma db push       # Creates all tables
node src/seed.js         # Seeds demo data
npm run dev              # Starts on http://localhost:5000
```

### 3. Set Up the Client

Open a new terminal:
```bash
cd client
npm install
npm run dev              # Starts on http://localhost:5173
```

### 4. Login with Demo Accounts

| Role | Email | Password |
|------|-------|----------|
| Admin | admin@abms.com | admin123 |
| Client | demo@abms.com | client123 |

---

## Hosting for Presentation

### Backend – Render (Free)
1. Go to https://render.com and sign up (GitHub login recommended)
2. Click **New → Web Service**
3. Connect your GitHub repo (push the `server/` folder or the whole repo)
4. Settings:
   - **Root Directory:** `server`
   - **Build Command:** `npm install && npx prisma generate && npx prisma db push && node src/seed.js`
   - **Start Command:** `npm start`
5. Add **Environment Variables** from `server/.env`
6. Deploy — you'll get a URL like `https://abms-server.onrender.com`

### Frontend – Vercel (Free)
1. Go to https://vercel.com and sign up (GitHub login recommended)
2. Click **New Project → Import** your repo
3. Settings:
   - **Root Directory:** `client`
   - **Framework Preset:** Vite
4. Add Environment Variable:
   - `VITE_API_URL` = `https://your-render-url.onrender.com/api`
5. Deploy — you'll get a URL like `https://abms.vercel.app`

### Update CORS on backend
In `server/.env` on Render, set:
```
CLIENT_URL=https://your-vercel-url.vercel.app
```

---

## Project Structure

```
Group 24/
├── client/                   # React + Vite + Tailwind
│   ├── src/
│   │   ├── pages/            # Landing, Login, Register, Dashboard, BookAppointment, MyAppointments
│   │   ├── pages/Admin*      # Admin Dashboard, Appointments, Services, Users
│   │   ├── components/       # Navbar, Layout, AdminLayout
│   │   ├── context/          # AuthContext (JWT auth state)
│   │   └── lib/api.js        # Axios instance with auth interceptor
│   └── package.json
│
└── server/                   # Node.js + Express + Prisma
    ├── prisma/schema.prisma  # DB schema: User, Service, TimeSlot, Appointment
    ├── src/
    │   ├── routes/           # auth, services, appointments, admin
    │   ├── controllers/      # business logic
    │   ├── middleware/        # JWT auth, admin guard
    │   └── seed.js           # Demo data seeder
    └── package.json
```

## Tech Stack
- **Frontend:** React 18, Vite, Tailwind CSS, React Router v6, Axios
- **Backend:** Node.js, Express, Prisma ORM
- **Database:** PostgreSQL (Supabase)
- **Auth:** JWT (JSON Web Tokens)
- **Hosting:** Vercel (frontend) + Render (backend)
