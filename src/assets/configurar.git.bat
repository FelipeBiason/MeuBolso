@echo off

set /p GIT_NAME=Digite seu nome de usuario do Git: 
set /p GIT_EMAIL=Digite seu e-mail do Git: 

git config user.name "%GIT_NAME%"
git config user.email "%GIT_EMAIL%"
echo Git configurado com sucesso!
pause

@REM git init
@REM git add .
@REM git commit -m "primeiro commit"
@REM git branch -M main
@REM git remote add origin https://github.com/SEU_USUARIO/SEU_REPOSITORIO.git
@REM git push -u origin main

@REM git pull origin main --allow-unrelated-histories
