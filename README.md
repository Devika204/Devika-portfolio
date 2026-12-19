# Devika S. — 3D Interactive Portfolio

A responsive React portfolio with a Three.js hero visual, animated sections, project filtering, theme switching, and a contact form.

## Requirements
- Node.js 18.18+ (Node 20 LTS recommended)
- npm

## Run locally
```bash
npm install
npm run dev
```
Open the local URL printed by Vite (usually http://localhost:5173).

## Production build
```bash
npm run build
npm run preview
```
The production website is generated in `dist/`.

## Personalize before publishing
Open `src/App.jsx` and update the `PROFILE` object:
- `email`: your real public contact email
- `linkedin`: your actual LinkedIn profile URL
- `github`: verify your GitHub profile URL
- `resume`: keep `/Devika_S_Resume.pdf` or change the path

Add your resume PDF to `public/Devika_S_Resume.pdf`.

The project details for BookScript and Beatmint are intentionally conservative because detailed descriptions were not supplied. Update their descriptions and technology tags after verifying their repository contents. Taste-Bites and TasteBites may be duplicate repositories; this portfolio currently lists TasteBites once.

## Contact form
The contact form works in two modes:
1. Without EmailJS settings, it opens the visitor's default email application with the message prefilled. Replace `PROFILE.email` first.
2. For direct form delivery, create an EmailJS account and configure a service and email template. Copy `.env.example` to `.env`, then fill in:
   - `VITE_EMAILJS_SERVICE_ID`
   - `VITE_EMAILJS_TEMPLATE_ID`
   - `VITE_EMAILJS_PUBLIC_KEY`

The EmailJS template should accept `from_name`, `reply_to`, and `message`. Restart the dev server after editing `.env`. Do not put private service credentials in client-side code; use only the EmailJS public key intended for browser use.

## Deploy to Netlify
### Option A — GitHub deployment
1. Create a GitHub repository and push this project.
2. In Netlify, choose **Add new site → Import an existing project**.
3. Connect GitHub and select the repository.
4. Set build command to `npm run build`.
5. Set publish directory to `dist`.
6. Add the three EmailJS environment variables in **Site configuration → Environment variables** if using direct form delivery.
7. Deploy.

### Option B — Manual deployment
1. Run `npm install` and `npm run build`.
2. Upload the generated `dist` folder to Netlify using its manual deploy interface.

## Responsive and accessibility notes
- Layout adapts to desktop, tablet and mobile.
- Mobile navigation is collapsible.
- Theme toggle switches between dark and light themes.
- Reduced-motion preferences are respected for CSS and motion effects.
- The 3D scene uses a constrained pixel ratio and does not allow camera zoom or pan.

## Content accuracy
The project metrics shown for TrustTrace reflect the supplied project information. Do not add further performance claims unless verified. The research section is a research-interest overview, not a publication list; add publication titles, venue, year and DOI only after confirming the details.
