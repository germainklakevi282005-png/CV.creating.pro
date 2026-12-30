@echo off
chcp 65001 >nul
title Site CV - Serveur Local
cd /d "%~dp0"
set "PATH=C:\Program Files\nodejs;%PATH%"
echo Lancement du site CV en local...
echo Votre navigateur va s'ouvrir sur http://localhost:5173
echo (Fermez cette fenetre pour arreter le serveur)
echo.
call npm.cmd run dev -- --host 127.0.0.1 --port 5173 --open
pause

