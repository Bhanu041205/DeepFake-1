# Backend README

Python Flask API for Deepfake Detection

## Local Development

### Setup
```bash
python -m venv venv
venv\Scripts\activate  # Windows
source venv/bin/activate  # Mac/Linux

pip install -r requirements.txt
```

### Run
```bash
python app.py
```

Server runs at `http://localhost:5000`

## API Endpoints

### `/api/health` (GET)
Health check endpoint
```bash
curl http://localhost:5000/api/health
```

### `/api/detect` (POST)
Detect deepfake in uploaded file
```bash
curl -X POST -F "file=@video.mp4" http://localhost:5000/api/detect
```

Response:
```json
{
  "filename": "video.mp4",
  "is_deepfake": false,
  "confidence": 0.95,
  "timestamp": "2024-03-04T10:30:00"
}
```

## Model Integration

Update `app.py` to load your pretrained model:
```python
# Load model
model = EnsembleDetector()
model.load_state_dict(torch.load('checkpoints/pretrained_dfdc200_20260125/checkpoint_best_efficientnet_b0.pt'))
model.eval()
```

## Deployment

See [DEPLOYMENT_GUIDE.md](../DEPLOYMENT_GUIDE.md)
