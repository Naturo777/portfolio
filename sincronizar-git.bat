@echo off
rem Sincroniza as 5 pastas com o GitHub depois do redesenho.
rem Descarta so os arquivos que o Claude alterou (identicos aos do GitHub) e faz git pull.

echo ===== portfolio
cd /d "C:\Users\mmfal\portfolio"
git checkout -- index.html css/estilo.css js/site.js img/loja.webp
if exist DESIGN.md del DESIGN.md
git pull --ff-only
git log -1 --oneline
echo.
echo ===== dashboard-mortalidade-global
cd /d "C:\Users\mmfal\dashboard-mortalidade-global"
git checkout -- docs/index.html docs/css/style.css docs/js/app.js
if exist DESIGN.md del DESIGN.md
git pull --ff-only
git log -1 --oneline
echo.
echo ===== dashboard-acidentes-transito
cd /d "C:\Users\mmfal\dashboard-acidentes-transito"
git checkout -- docs/index.html docs/css/style.css docs/js/app.js
if exist DESIGN.md del DESIGN.md
git pull --ff-only
git log -1 --oneline
echo.
echo ===== dashboard-desastres-clima
cd /d "C:\Users\mmfal\dashboard-desastres-clima"
git checkout -- docs/index.html docs/css/style.css docs/js/app.js
if exist DESIGN.md del DESIGN.md
git pull --ff-only
git log -1 --oneline
echo.
echo ===== loja-eletronicos
cd /d "C:\Users\mmfal\loja-eletronicos"
git checkout -- static/css/loja.css static/css/painel.css static/js/painel.js static/img/circuitos.svg templates/base.html templates/painel/base.html
if exist DESIGN.md del DESIGN.md
git pull --ff-only
git log -1 --oneline
echo.
echo Pronto. Pode fechar esta janela.
pause
