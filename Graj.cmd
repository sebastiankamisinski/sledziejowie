@echo off
rem Gra w trybie Wysokim, w osobnym oknie Chrome na mocnej karcie graficznej (osobny profil w folderze TEMP, zwykly Chrome bez zmian).
cd /d "%~dp0"
title Sledziejowice - nie zamykaj tego okna podczas gry
set "ADRES=http://localhost:5190/?jakosc=wysoki"
set "CHROME=%ProgramFiles%\Google\Chrome\Application\chrome.exe"
if not exist dist\index.html call npm run build
curl -s -o nul -m 3 http://localhost:5190/ && goto okno
start "Serwer gry Sledziejowice - nie zamykaj" /min cmd /c "npx vite preview --port 5190 --strictPort"
for /l %%i in (1,1,20) do (
  curl -s -o nul -m 2 http://localhost:5190/ && goto okno
  ping -n 2 127.0.0.1 >nul
)
echo Serwer gry nie wystartowal.
pause
exit /b 1
:okno
if exist "%CHROME%" (
  start "" "%CHROME%" --user-data-dir="%TEMP%\sledziejowice-gra" --no-first-run --no-default-browser-check --force_high_performance_gpu --start-maximized --app="%ADRES%"
) else (
  start "" "%ADRES%"
)
