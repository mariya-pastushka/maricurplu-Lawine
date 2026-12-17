@echo off
setlocal
cd /d "%~dp0"
set "LAWINE_URL=http://127.0.0.1:3017/"
powershell -NoProfile -Command "try { if ((Invoke-WebRequest -UseBasicParsing $env:LAWINE_URL -TimeoutSec 2).Content -match 'maricurplu Lawine') { exit 0 } } catch {} exit 1"
if not errorlevel 1 goto open
if not exist "node_modules\next\dist\bin\next" (
  call npm.cmd ci
  if errorlevel 1 goto failed
)
if not exist ".next\BUILD_ID" (
  call npm.cmd run build
  if errorlevel 1 goto failed
)
powershell -NoProfile -Command "$p = Start-Process -FilePath (Get-Command node.exe).Source -ArgumentList 'node_modules/next/dist/bin/next','start','--hostname','127.0.0.1','--port','3017' -WorkingDirectory (Get-Location).Path -WindowStyle Hidden -PassThru; for ($i = 0; $i -lt 30; $i++) { if ($p.HasExited) { exit 1 }; try { if ((Invoke-WebRequest -UseBasicParsing $env:LAWINE_URL -TimeoutSec 2).Content -match 'maricurplu Lawine') { exit 0 } } catch {}; Start-Sleep -Milliseconds 500 }; exit 1"
if errorlevel 1 goto failed
:open
start "" "%LAWINE_URL%"
exit /b 0
:failed
echo Could not start maricurplu Lawine. Check the build and local port 3017.
pause
exit /b 1
