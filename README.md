# Praveen Reddy School — Next.js Website

A professional, image-rich school website built with **Next.js 14** + **TypeScript**.

## 🚀 Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

---

## 📁 Project Structure

```
src/
├── app/
│   ├── layout.tsx        ← Root layout + SEO metadata
│   ├── page.tsx          ← Home page (assembles all sections)
│   └── globals.css       ← CSS variables, fonts, resets
└── components/
    ├── Navbar.tsx/css     ← Sticky transparent → dark nav, mobile hamburger
    ├── Hero.tsx/css       ← Full-screen hero with campus bg + floating card
    ├── About.tsx/css      ← School story with 3 real images
    ├── Programs.tsx/css   ← 6 program cards with photos
    ├── Gallery.tsx/css    ← Masonry photo grid (6 real campus images)
    ├── Library.tsx/css    ← Library stats + category breakdown + images
    ├── Testimonials.tsx/css ← 3 testimonials over blurred campus bg
    ├── Enquiry.tsx/css    ← Admission form with image panel (client component)
    └── Footer.tsx/css     ← Full footer with links + contact
```

---

## 🖼️ Real Images Used (Unsplash CDN)
All images load from `images.unsplash.com` — free, high-quality, and fast. No downloads needed.

| Section        | Image Description              |
|----------------|-------------------------------|
| Hero           | Modern school campus           |
| Hero Card      | Students in classroom          |
| About (main)   | School library / study hall    |
| About (small)  | Classroom + students studying  |
| Programs (×6)  | Per-grade relevant photos      |
| Gallery (×6)   | Campus, class, lab, sports     |
| Library        | Library shelves + reading      |
| Testimonials   | Alumni portraits (bg campus)   |
| Enquiry        | Students learning (panel bg)   |

---

## 🎨 Design System

| Token      | Value     | Use |
|------------|-----------|-----|
| `--navy`   | #0A1628   | Primary dark |
| `--gold`   | #D4973A   | Accent / CTA |
| `--gold2`  | #F0B955   | Highlights |
| `--cream`  | #FAFAF7   | Page background |
| `--muted`  | #64748B   | Body text |

Font: **Cormorant Garamond** (headings) + **Plus Jakarta Sans** (body)

---

## 📦 Build for Production

```bash
npm run build
npm start
```

---

## 🔗 Connecting the Enquiry Form

To send real emails, create `src/app/api/enquiry/route.ts`:

```ts
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  const data = await req.json();
  // Send via Resend, Nodemailer, SendGrid, etc.
  console.log("Enquiry received:", data);
  return NextResponse.json({ ok: true });
}
```

Then call `fetch('/api/enquiry', { method: 'POST', body: JSON.stringify(form) })` from `Enquiry.tsx`.

---

## ✏️ Customisation Tips

- **School name / details** → update each component's text directly
- **Colours** → change CSS variables in `globals.css`
- **Images** → swap Unsplash URLs with your own photos (update `next.config.js` `remotePatterns` if using a different CDN)
- **Add pages** → create `src/app/admissions/page.tsx`, `src/app/contact/page.tsx`, etc.
