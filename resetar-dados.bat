@echo off
chcp 65001 >nul
cd /d "%~dp0"
title Sobra Boa - Resetar dados de teste
echo Garantindo que o banco esta no ar...
docker compose up -d db
timeout /t 4 >nul
echo Restaurando os dados de teste (seed)...
cd /d "%~dp0backend"
call npx ts-node prisma/seed.ts
echo.
echo Pronto! Dados restaurados ao estado inicial da demonstracao.
echo (Use antes de apresentar se tiver baguncado os dados testando.)
pause
