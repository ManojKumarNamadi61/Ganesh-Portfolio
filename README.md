# Boorchu Ganesh — Portfolio

Personal developer portfolio for **Boorchu Ganesh**, a Bengaluru-based Software Developer specialising in full-stack web development and Generative AI applications.

## Setup & Local Development

1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the development server (runs on port `3000`):
   ```bash
   npm run dev
   ```
3. Build for production:
   ```bash
   npm run build
   ```
4. Run ESLint:
   ```bash
   npm run lint
   ```

## Editing Portfolio Content

All personal information, skills, featured projects, work experience, education, certifications, and social links live in:

- `src/data/portfolio.js`

### Adding Your Resume PDF

1. Place your PDF file at `public/resume.pdf`.
2. In `src/data/portfolio.js`, update `profile.resumeUrl` from `null` to `'/resume.pdf'`.

### Adding Project Links or Production Screenshots

In `src/data/portfolio.js`:
- Set `liveUrl` and/or `sourceUrl` on any project entry in `projects` to enable **Live Demo** / **Source Code** buttons in that project's case study modal.
- Keep unknown or private URLs as `null` so unverified links are not displayed.

### Contact Configuration

- Direct email (`ganeshboorchu@gmail.com`) and copy-to-clipboard work out of the box, alongside a `mailto:` compose helper.
- Phone (`+91 8919685890`) is stored in `src/data/portfolio.js` with `showPhone: false` so it remains hidden from the public site unless explicitly enabled.
