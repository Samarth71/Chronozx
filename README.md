# ChronosZX
## Run locally
    pip install -r backend/requirements.txt
    uvicorn main:app --app-dir backend --reload
Open http://localhost:8000
Scan reading needs Tesseract installed locally (the Dockerfile adds it).
## One-time setup (required)
1. Supabase > project chronoszx > Authentication > Third-Party Auth > Add Firebase, Project ID: chronozx
2. Firebase console > Authentication > Sign-in method: enable Email/Password and Google
3. After deploying, add your domain in Firebase > Authentication > Settings > Authorized domains
## Deploy
Push this folder to GitHub and create a Docker web service (Render, Railway).
## Font
If you hold a Lufga licence, put Lufga-Light/Regular/Medium/Bold.woff2 in frontend/fonts/.
