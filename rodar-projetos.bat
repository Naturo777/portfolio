@echo off
rem Sobe o portfolio, os 3 dashboards e a loja em servidores locais (cada um numa janela).
rem Para parar, feche as janelas que abrirem.
set PY=C:\Users\mmfal\loja-eletronicos\.venv\Scripts\python.exe

start "Portfolio :8000" cmd /k "cd /d C:\Users\mmfal\portfolio && %PY% -m http.server 8000"
start "Mortalidade :8001" cmd /k "cd /d C:\Users\mmfal\dashboard-mortalidade-global\docs && %PY% -m http.server 8001"
start "Acidentes :8002" cmd /k "cd /d C:\Users\mmfal\dashboard-acidentes-transito\docs && %PY% -m http.server 8002"
start "Clima :8003" cmd /k "cd /d C:\Users\mmfal\dashboard-desastres-clima\docs && %PY% -m http.server 8003"
start "Loja :8010" cmd /k "cd /d C:\Users\mmfal\loja-eletronicos && %PY% manage.py runserver 8010"

echo.
echo Servidores iniciados:
echo   Portfolio    http://localhost:8000
echo   Mortalidade  http://localhost:8001
echo   Acidentes    http://localhost:8002
echo   Clima        http://localhost:8003
echo   Loja         http://localhost:8010   (painel: http://localhost:8010/painel/)
