@echo off
setlocal
cd /d "%~dp0"
python -c "import sys; sys.exit(sys.version_info < (3, 10))" >nul 2>&1
if not errorlevel 1 goto use_python
py -3 -c "import sys; sys.exit(sys.version_info < (3, 10))" >nul 2>&1
if not errorlevel 1 goto use_launcher
echo Installe Python 3.10 ou une version plus recente pour demarrer English Mastery.
pause
exit /b 1

:use_python
python backend\server.py --open %*
goto done

:use_launcher
py -3 backend\server.py --open %*

:done
if errorlevel 1 pause
