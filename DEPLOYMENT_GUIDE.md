# Deployment Guide: Vercel + Render

## Project Structure
```
DeepFake-Video-Detection/
├── backend/          # Flask API + ML models (deploy to Render)
│   ├── app.py        # Main Flask application
│   ├── src/          # Detection modules
│   ├── checkpoints/  # Pretrained model weights
│   ├── templates/    # Flask HTML templates
│   ├── static/       # CSS/JS for Flask
│   ├── requirements.txt
│   ├── Dockerfile
│   ├── Procfile
│   ├── render.yaml
│   └── wsgi.py
├── frontend/         # Next.js UI (deploy to Vercel)
│   ├── src/app/      # Pages and styles
│   ├── src/components/
│   ├── package.json
│   └── next.config.js
├── DEPLOYMENT_GUIDE.md
└── QUICK_START.md
```

## Prerequisites
- GitHub account with your code pushed
- Render.com account (free tier available)
- Vercel account (free tier available)

---

## Part 1: Deploy Backend on Render

### Step 1: Push to GitHub
```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin <your-repo-url>
git push -u origin main
```

### Step 2: Create Render Service
1. Go to [render.com](https://render.com)
2. Click **New+** → **Web Service**
3. Connect your GitHub repository
4. Set the **Root Directory** to `backend`
5. Fill in the following:
   - **Name**: `deepfake-detection-api`
   - **Environment**: Python
   - **Build Command**: `pip install -r requirements.txt`
   - **Start Command**: `gunicorn wsgi:app --bind 0.0.0.0:$PORT --workers 2 --timeout 300`
   - **Plan**: Free (or Starter)

### Step 3: Configure Environment Variables
In Render dashboard → Environment:
```
PORT=5000
FLASK_ENV=production
```

### Step 4: Get Your Backend URL
After deployment, you'll get a URL like:
```
https://deepfake-detection-api.onrender.com
```

Copy this URL — you'll need it for the frontend.

---

## Part 2: Deploy Frontend on Vercel

### Step 1: Deploy on Vercel
1. Go to [vercel.com](https://vercel.com)
2. Click **Add New** → **Project**
3. Select your GitHub repository
4. Set the **Root Directory** to `frontend`
5. In **Environment Variables**, add:
   ```
   NEXT_PUBLIC_API_URL=https://deepfake-detection-api.onrender.com
   ```
6. Click **Deploy**

### Step 2: Get Your Frontend URL
After deployment, you'll get a URL like:
```
https://deepfake-detection.vercel.app
```

---

## Testing the Integration

1. Visit your Vercel URL
2. Upload a test video/image
3. Check that it calls your Render backend API
4. Verify results return correctly

## Troubleshooting

### CORS Issues
The backend already includes `flask-cors`. If you still see CORS errors, verify in `backend/app.py`:
```python
from flask_cors import CORS
CORS(app)
```

### Backend Not Responding
Check Render logs:
- Render dashboard → your service → Logs
- Verify build and start commands succeeded
- Ensure **Root Directory** is set to `backend`

### Frontend Not Loading
Check Vercel logs:
- Vercel dashboard → Deployments → View logs
- Ensure `NEXT_PUBLIC_API_URL` environment variable is set
- Ensure **Root Directory** is set to `frontend`

---

## Production Checklist

- [ ] Model checkpoint file uploaded to Render
- [ ] API rate limiting configured
- [ ] Error logging setup
- [ ] CORS properly configured
- [ ] Environment variables secured (no API keys in code)
- [ ] Frontend build tested locally (`cd frontend && npm run build`)
- [ ] Backend endpoints tested with curl/Postman
- [ ] Load testing done on Render instance
