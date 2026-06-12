@echo off
echo ================================================
echo  Inventory ^& Order Management - Local Dev
echo ================================================
echo.

:: ---- Backend ----
cd /d "%~dp0backend"
if not exist venv (
    echo Creating Python virtual environment...
    python -m venv venv
)
echo Starting Backend on http://localhost:8000 ...
start "Inventory Backend" cmd /k "call venv\Scripts\activate && pip install -r requirements-dev.txt -q && uvicorn main:app --reload --host 0.0.0.0 --port 8000"

:: Give backend a moment to bind
timeout /t 3 /nobreak > nul

:: ---- Frontend ----
cd /d "%~dp0frontend"
echo Starting Frontend...
start "Inventory Frontend" cmd /k "npm install && npm start"

:: Back to root
cd /d "%~dp0"
echo.
echo ================================================
echo  Backend:  http://localhost:8000
echo  API Docs: http://localhost:8000/docs
echo  Frontend: http://localhost:3000 (or 3001)
echo ================================================
echo Both servers are starting in separate windows.
pause
