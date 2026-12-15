# ChronosZX
Private health record. Data is encrypted in the browser before it reaches the database.

- `frontend/` the whole app (static site). Reports, scans, DICOM, research and clearance run in the browser.
- `backend/` optional Python version of the same tools (FastAPI). Not needed for the Netlify deploy.

## Deploy (Netlify)
Import this repo in Netlify. `netlify.toml` already sets the publish folder to `frontend`.

## One-time setup
1. Firebase > Authentication > Sign-in method: enable Email/Password and Google.
2. Firebase > Authentication > Settings > Authorized domains: add your site domain.
3. Supabase > Authentication > Third-Party Auth: add Firebase, Project ID `chronozx`.

## Font
If you hold a Lufga licence, put Lufga-Light/Regular/Medium/Bold.woff2 in `frontend/fonts/`.

Decision support only. Not a diagnosis or a replacement for a licensed doctor.
