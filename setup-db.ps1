Set-Location "C:\Users\TV SAMUK\Downloads\develop-nhovax-platform-with-seo"

Write-Host "Iniciando servidor Next.js..." -ForegroundColor Cyan
npm run dev | Out-Null &

Start-Sleep -Seconds 8

Write-Host "Fazendo seed dos dados..." -ForegroundColor Green
$response = Invoke-WebRequest -Uri "http://localhost:3000/api/seed" -Method POST -ContentType "application/json" -ErrorAction SilentlyContinue

if ($response.StatusCode -eq 200) {
    Write-Host "✓ Seed completado com sucesso!" -ForegroundColor Green
    Write-Host $response.Content | ConvertFrom-Json | ConvertTo-Json -Depth 10
} else {
    Write-Host "✗ Erro no seed" -ForegroundColor Red
    Write-Host $response
}
