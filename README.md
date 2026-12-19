# Devika S. — Interactive Portfolio

A responsive React portfolio with a Three.js hero visual, animated sections, project filtering, theme switching, and a contact form.

## Personalize before publishing
Open `src/App.jsx` and update the `PROFILE` object:
- `email`: your real public contact email
- `linkedin`: your actual LinkedIn profile URL
- `github`: verify your GitHub profile URL
- `resume`: keep `/Devika_S_Resume.pdf` or change the path

Add your resume PDF to `public/Devika_S_Resume.pdf`.

The project details for BookScript and Beatmint are intentionally conservative because detailed descriptions were not supplied. Update their descriptions and technology tags after verifying their repository contents.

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
