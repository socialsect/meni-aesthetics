# Meni

A website concept for a fictional, doctor-led aesthetics clinic in Chennai. It is a template to show clinic owners; the clinic, doctor, reviews and prices are invented, and the people in the photographs are models.

Live: https://meni-aesthetics.vercel.app

## Stack

Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4, GSAP ScrollTrigger, Lenis, Motion, three.js with React Three Fiber and custom GLSL shaders.

## Run it

```bash
npm install
npm run dev
```

## What is on the homepage

- Hero: a satin cloth over the portrait, drawn in a shader, that closes and opens on scroll.
- Treatments: five photographs on a 3D ring that opens around the viewer.
- Rooms, doctor, consultation (a 3D satin ribbon), before and after (drag to press the cloth smooth), reviews, prices, questions, and a booking form.

Every scene has a still version for reduced motion and for browsers without WebGL.

## Before launch

- The booking form does not send anything yet. Connect it to email, WhatsApp or a CRM.
- Replace the sample doctor, reviews, prices and hours with real ones.
- Remove `robots: { index: false }` in `src/app/layout.tsx` so search engines can list the site.

Photographs from Pexels.
