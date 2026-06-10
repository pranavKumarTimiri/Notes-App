@echo off
echo ========================================
echo  Notes App - Setup Script (Windows)
echo ========================================

echo.
echo [1/3] Setting up Python backend...
cd backend
python -m venv venv
call venv\Scripts\activate
pip install -r requirements.txt
cd ..

echo.
echo [2/3] Setting up React frontend...
cd frontend
npm install
cd ..

echo.
echo [3/3] Setup complete!
echo.
echo To start the app:
echo   Backend:  cd backend ^&^& venv\Scripts\activate ^&^& uvicorn main:app --reload
echo   Frontend: cd frontend ^&^& npm run dev
echo.
pause
