@echo off
cd /d "%~dp0"
python -m http.server 8093 --bind 127.0.0.1
if errorlevel 1 pause
