## Shauvik Roy – Portfolio

Modern, high-performance portfolio built with Vue 3, Vite, Tailwind CSS, and Motion One (Framer Motion–style animations for Vue).

### Tech Stack

- **Framework**: Vue 3 + Vite
- **Styling**: Tailwind CSS (dark mode by default)
- **Animations**: Motion One (`@motionone/vue`) for Framer Motion–style micro-interactions
- **Deployment**: Optimized for Vercel

### Local Development

1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the dev server:
   ```bash
   npm run dev
   ```
3. Open the URL shown in the terminal (typically `http://localhost:5173`).

### Preparing Assets

- Place your latest resume PDF in the `public/` folder and name it:
  - `Shauvik_Roy_TechLead_FullStack_Resume.pdf`
- Update your actual LinkedIn URL in:
  - `src/constants/profile.js` (`PROFILE.linkedin`)
- **Contact form (Formspree, free):** To receive contact form submissions by email:
  1. Go to [formspree.io](https://formspree.io) and sign up (free).
  2. Create a new form and set the email where you want to receive messages.
  3. Copy your form ID from the form’s URL (e.g. `https://formspree.io/f/xyzabc` → ID is `xyzabc`).
  4. In `src/constants/profile.js`, set `formspreeFormId: "xyzabc"` (replace with your ID).
  Formspree free tier allows 50 submissions per month; each submission is emailed to you.

### Deploying to Vercel

1. Push this project to a GitHub repository.
2. Go to `https://vercel.com` and create a new project.
3. Import the GitHub repo and keep defaults:
   - **Framework preset**: `Vite`
   - **Build command**: `npm run build`
   - **Output directory**: `dist`
4. Click **Deploy**—Vercel will build and host the site with automatic previews for future pushes.

### Next Improvements

- Add a blog or case-study section that deep-dives into 2–3 flagship projects (architecture diagrams, trade-offs, metrics).
- Add project-specific pages for major systems (vehicle inspection platform, AI patent generator, CRM) with more detail for founders and hiring managers.

