# 3B Performance Tuning

Premium ECU Chip Tuning & Remapping Website built with Next.js 14, Three.js, and Framer Motion.

## 🚀 Key Features

- **Ultra-Premium Design**: Dark-mode first aesthetic with Samsung-level scroll interactions.
- **3D Visualizations**: Animated 3D car hero, engine power curve, and loading screen.
- **Tuner Dashboard**: Cloud-based file service with drag & drop ECU file uploads.
- **Vehicle Catalog**: Searchable database with stock vs tuned performance comparisons.
- **Next.js 14 App Router**: High-performance, SEO-optimized structure.
- **Responsive Animations**: Fully fluid experience across all devices.

## 🛠 Tech Stack

- **Framework**: Next.js 14 (App Router), TypeScript
- **Styling**: Tailwind CSS
- **3D Engine**: Three.js, @react-three/fiber, @react-three/drei
- **Animations**: Framer Motion
- **Database**: Prisma + PostgreSQL
- **Icons**: Lucide React

## 📦 Getting Started

### 1. Clone & Install

```bash
# Clone the repository
git clone https://github.com/your-repo/3b-performance.git
cd 3b-performance

# Install dependencies
npm install
```

### 2. Environment Setup

Create a `.env` file in the root directory:

```env
DATABASE_URL="postgresql://user:password@localhost:5432/3b_performance"
NEXTAUTH_SECRET="your-secret-key"
NEXTAUTH_URL="http://localhost:3000"
```

### 3. Database Sync

```bash
npx prisma db push
```

### 4. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the application.

## 🚢 Deployment

The project is optimized for **Vercel**. Simply connect your GitHub repository and follow the standard Next.js deployment steps.

---

Designed with ❤️ by **3B Performance Team**.
