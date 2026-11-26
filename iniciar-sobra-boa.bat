@echo off
chcp 65001 >nul
cd /d "%~dp0"
title Sobra Boa - Inicializador
echo ============================================
echo    SOBRA BOA - iniciando o sistema completo
echo ============================================
echo.

echo [1/4] Verificando o Docker...
docker info >nul 2>&1
if errorlevel 1 (
  echo    Docker nao esta rodando. Abrindo o Docker Desktop...
  start "" "C:\Program Files\Docker\Docker\Docker Desktop.exe"
)
:waitdocker
docker info >nul 2>&1
if errorlevel 1 (
  echo    Aguardando o Docker ficar pronto...
  timeout /t 3 >nul
  goto waitdocker
)
echo    Docker OK.

echo [2/4] Subindo o banco PostgreSQL...
docker compose up -d db
timeout /t 4 >nul

echo [3/4] Abrindo back-end (API) e front-end em janelas separadas...
start "Sobra Boa - API (3000)" cmd /k "cd /d %~dp0backend && npm run start:dev"
start "Sobra Boa - Front (5173)" cmd /k "cd /d %~dp0frontend && npm run dev"

echo [4/4] Aguardando o front-end subir...
timeout /t 12 >nul
start "" http://localhost:5173

echo.
echo ============================================
echo    PRONTO!
echo    App.......: http://localhost:5173
echo    Swagger...: http://localhost:3000/docs
echo.
echo    Contas (senha: senha123):
echo      doador   -^> contato@paonosso.com
echo      entidade -^> contato@maosdadas.org
echo      admin    -^> admin@sobraboa.org
echo ============================================
echo    Deixe as 2 janelas de terminal ABERTAS durante a apresentacao.
echo    Para encerrar depois, rode: parar-sobra-boa.bat
echo.
pause
