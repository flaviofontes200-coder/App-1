@echo off
set "PATH=%PATH%;C:\Program Files\nodejs"
cd /d "%~dp0"
call npx expo start --web
