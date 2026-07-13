@echo off
set "PATH=%PATH%;C:\Program Files\nodejs"
cd /d "%~dp0"
call npx tsx watch src/server.ts
