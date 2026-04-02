@echo off
echo ====================================================
echo INICIANDO O SERVIDOR LOCAL - PROGRAMA FITNESS (SITE 2)
echo ====================================================
echo.
echo O Quizz foi restaurado! Como a pagina usa um sistema 
echo avancado (Next.js/React), ela precisa rodar em um 
echo servidor para que o botao "Continuar" funcione.
echo.
echo Abrindo em http://localhost:8001 automaticamente...
echo.

:: Abre o navegador no localhost
start http://localhost:8001

:: Inicia o servidor Python na porta 8001
python -m http.server 8001
