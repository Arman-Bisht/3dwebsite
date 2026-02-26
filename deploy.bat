@echo off
echo ========================================
echo   CyberKeys - Vercel Deployment
echo ========================================
echo.

echo [1/3] Building project...
call npm run build
if %errorlevel% neq 0 (
    echo Build failed!
    pause
    exit /b 1
)
echo Build successful!
echo.

echo [2/3] Deploying to Vercel...
echo.
echo Please answer the following prompts:
echo - Set up and deploy? Type: Y
echo - Link to existing project? Type: N
echo - Project name? Type: cyberkeys
echo - Directory? Press: ENTER
echo - Override settings? Type: N
echo.
pause

vercel --prod

echo.
echo ========================================
echo   Deployment Complete!
echo ========================================
echo.
echo Your site is now live!
echo Check the URL above.
echo.
pause
