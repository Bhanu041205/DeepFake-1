# Quick Deployment Checklist

## Pre-Deployment
- [ ] Create GitHub repository with both `backend/` and `frontend/` folders
- [ ] Push code to GitHub
- [ ] Test locally:
  - Backend: `cd backend && python app.py`
  - Frontend: `cd frontend && npm run dev`

## Backend Deployment (Render)

1. Go to [render.com](https://render.com)
2. Create new Web Service from GitHub
3. Set **Root Directory** to `backend`
4. Configuration:
   - Build: `pip install -r requirements.txt`
   - Start: `gunicorn wsgi:app --bind 0.0.0.0:$PORT --workers 2 --timeout 300`
5. Add Environment Variables (`PORT=5000`, `FLASK_ENV=production`)
6. Deploy
7. Copy the deployed URL (e.g., `https://your-api.onrender.com`)

## Frontend Deployment (Vercel)

1. Go to [vercel.com](https://vercel.com)
2. Import project from GitHub
3. Set **Root Directory** to `frontend`
4. Add Environment Variable:
   ```
   NEXT_PUBLIC_API_URL=<Your Render URL from above>
   ```
5. Deploy
6. Your app is live at the Vercel URL!

## Post-Deployment

- [ ] Test detection endpoint
- [ ] Monitor Render logs for errors
- [ ] Monitor Vercel logs for frontend issues
- [ ] Update README with live URLs

## Useful Commands

```bash
# Windows - Run setup
setup.bat

# Mac/Linux - Run setup
chmod +x setup.sh
./setup.sh

# Local development
cd backend && python app.py      # Start backend on :5000
cd frontend && npm run dev       # Start frontend on :3000

# Build frontend for production
cd frontend && npm run build
```

## Support

- Render Docs: https://render.com/docs
- Vercel Docs: https://vercel.com/docs
- Next.js Docs: https://nextjs.org/docs
- Flask Docs: https://flask.palletsprojects.com
