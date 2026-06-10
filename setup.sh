#!/bin/bash
echo "========================================"
echo " Notes App - Setup Script (Mac/Linux)"
echo "========================================"

echo ""
echo "[1/3] Setting up Python backend..."
cd backend
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt
deactivate
cd ..

echo ""
echo "[2/3] Setting up React frontend..."
cd frontend
npm install
cd ..

echo ""
echo "[3/3] Setup complete!"
echo ""
echo "To start the app:"
echo "  Backend:  cd backend && source venv/bin/activate && uvicorn main:app --reload"
echo "  Frontend: cd frontend && npm run dev"
