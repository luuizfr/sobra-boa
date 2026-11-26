@echo off
chcp 65001 >nul
cd /d "%~dp0"
title Sobra Boa - Encerrar
echo Encerrando o Sobra Boa...
for /f "tokens=5" %%a in ('netstat -ano ^| findstr :3000 ^| findstr LISTENING') do taskkill /F /PID %%a >nul 2>&1
for /f "tokens=5" %%a in ('netstat -ano ^| findstr :5173 ^| findstr LISTENING') do taskkill /F /PID %%a >nul 2>&1
docker compose stop db
echo.
echo Encerrado. Pode fechar as janelas de terminal que sobraram.
timeout /t 3 >nul
