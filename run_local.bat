@echo off
title Dias Baswendro Portfolio (Flask Local Server)
cd /d "%~dp0"
if not exist ".venv" (
    echo Creating Python virtual environment...
    python -m venv .venv
)
call .venv\Scripts\activate.bat
echo Installing Flask dependencies...
pip install -q -r requirements.txt
echo Syncing data/portfolio.json -> dist/assets/js/data.js...
python scripts\sync_data.py
echo Starting Flask server at http://127.0.0.1:5050 ...
start "" http://127.0.0.1:5050
python app.py
pause
