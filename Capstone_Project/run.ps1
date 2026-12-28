# Starts Kafka, builds the backend and opens one window per application.
Set-Location $PSScriptRoot
$env:DB_PASSWORD = Read-Host 'MySQL root password'
$env:ADMIN_EMAIL = 'admin@exam.com'
$env:ADMIN_PASSWORD = Read-Host 'Admin password for the app (8+ characters; used when the admin is first created)'
# New random secrets on every run; nothing secret is stored in the code.
$env:JWT_SECRET = [guid]::NewGuid().ToString('N') + [guid]::NewGuid().ToString('N')
$env:INTERNAL_KEY = [guid]::NewGuid().ToString('N')

docker start kafka
if ($LASTEXITCODE -ne 0) { docker run -d --name kafka -p 9092:9092 apache/kafka:latest }

Set-Location "$PSScriptRoot\Backend"
.\mvnw.cmd clean install -DskipTests
if ($LASTEXITCODE -ne 0) { Write-Host 'Build failed. Fix the errors above first.'; return }

function Start-App($module) {
  Start-Process powershell -ArgumentList '-NoExit', '-Command', ".\mvnw.cmd -pl $module spring-boot:run" -WorkingDirectory "$PSScriptRoot\Backend"
}
Start-App 'eureka-server'
Start-Sleep -Seconds 20
'student-service', 'course-service', 'marks-service', 'api-gateway' | ForEach-Object { Start-App $_ }
Start-Process powershell -ArgumentList '-NoExit', '-Command', 'npm run dev' -WorkingDirectory "$PSScriptRoot\Frontend"
Write-Host 'Wait about a minute, then open http://localhost:5173 and log in as admin@exam.com'

