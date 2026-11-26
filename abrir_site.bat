@echo off
chcp 65001 > nul
echo ===================================================
echo     Iniciando Cardápio Online - Cantina da Raquel
echo ===================================================
echo.
start http://localhost:3000
node server.js
pause
