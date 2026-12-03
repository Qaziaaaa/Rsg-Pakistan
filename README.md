# iCB Regional Student Group Pakistan

Official community website prototype for **iCB Regional Student Group Pakistan(RSG)**, a student-focused bioinformatics community dedicated to learning, scientific engagement, webinars, workshops, and collaboration across Pakistan.

## Tech Stack

- **Frontend:** Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS v4, Motion (`motion/react`), Lucide Icons
- **Backend:** Next.js Route Handlers, Zod validation, `jose` JWT HTTP-only session cookies, `bcryptjs` password hashing, sliding-window rate limiting
- **Database:** MongoDB + Mongoose ODM
- **Media Storage:** Cloudinary (`cloudinary` v2 SDK)

## Features

- **Public Pages:** Home, About Us, Events (Upcoming & Past + dynamic `/events/[slug]`), Blogs & News (category filter + dynamic `/blogs/[slug]`), Gallery (masonry grid + native `<dialog>` lightbox with keyboard navigation), Contact Us (validated form + honeypot + MongoDB persistence).
- **Protected Admin Dashboard (`/admin`):**
  - Overview with live database statistics
  - Event Management (Create, Edit, Delete, Draft/Publish, Cover Upload)
  - Blog Management (Create, Edit, Delete, Draft/Publish, Featured Image Upload)
  - Gallery Management (Multi-image Upload, Album Organization, Event Association)
  - Announcement Management (Publish/Hide notices on homepage)
  - Contact Messages (Read/Unread, Delete)
  - Website Settings (Contact email, Social links, Community Joining URL, Footer text)

## Organization Logo

The official **iCB Regional Student Group Pakistan** logo is located at `public/logo.png` and used across the navigation bar, footer, and admin portal without altering its proportions or colors.

## Getting Started

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Configure environment variables:**
   Copy `.env.example` to `.env` and fill in your MongoDB, Auth Secret, Admin Seed, and Cloudinary credentials:
   ```bash
   cp .env.example .env
   ```

3. **Seed initial admin & sample records (optional but recommended):**
   ```bash
   npm run seed
   ```

4. **Run the development server:**
   ```bash
   npm run dev
   ```

5. **Open the site:**
   - Public site: `http://localhost:3000`
   - Admin dashboard: `http://localhost:3000/admin/login`

## Production Build & Deployment

```bash
npm run build
npm run start
```

Deploy to Vercel or any Node.js hosting platform with all variables from `.env.example` configured in the environment.
