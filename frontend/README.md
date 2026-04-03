# Frontend README

Next.js React frontend for Deepfake Detection

## Local Development

### Setup
```bash
npm install
```

### Run
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Environment Variables

Create `.env.local`:
```
NEXT_PUBLIC_API_URL=http://localhost:5000
```

**Note**: Variables starting with `NEXT_PUBLIC_` are exposed to browser.

## Build for Production

```bash
npm run build
npm run start
```

## Deployment

See [DEPLOYMENT_GUIDE.md](../DEPLOYMENT_GUIDE.md)

### On Vercel
```bash
vercel --prod
```

Auto-deploys on push to main branch.

## Project Structure

```
frontend/
├── src/
│   └── app/
│       ├── page.tsx       # Main detection page
│       ├── layout.tsx      # Root layout
│       └── globals.css     # Global styles
├── public/                 # Static assets
├── next.config.js
├── package.json
└── tsconfig.json
```
