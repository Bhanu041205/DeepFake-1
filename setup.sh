#!/bin/bash
# Quick setup script for Deepfake Detection project

echo "========================================"
echo "Deepfake Detection - Setup Script"
echo "========================================"

echo ""
echo "Step 1: Setting up Backend..."
cd backend
echo "Creating virtual environment..."
python3 -m venv .venv
source .venv/bin/activate
echo "Installing backend dependencies..."
pip install -r requirements.txt

echo ""
echo "Step 2: Setting up Frontend..."
cd ../frontend
echo "Installing frontend dependencies..."
npm install

echo ""
echo "Step 3: Installation Complete!"
echo ""
echo "To run locally:"
echo "  Backend:  cd backend && source .venv/bin/activate && python app.py"
echo "  Frontend: cd frontend && npm run dev"
echo ""
echo "Backend will run on: http://localhost:5000"
echo "Frontend will run on: http://localhost:3000"
echo ""
echo "For deployment, see: DEPLOYMENT_GUIDE.md"
