# One-time setup: reuses the Maven wrapper and React setup from the lab folders.
$ErrorActionPreference = 'Stop'
Set-Location $PSScriptRoot
$labs = Join-Path $PSScriptRoot '..\lab-exercises'
$wrapper = Join-Path $labs 'Day-09-Eureka-Feign\eureka-server'
Copy-Item "$wrapper\mvnw", "$wrapper\mvnw.cmd" . -Force
Copy-Item "$wrapper\.mvn" . -Recurse -Force
$react = Join-Path $labs 'Day-22-React-Integration\student-react-app'
Copy-Item "$react\package.json", "$react\package-lock.json" frontend -Force
Set-Location frontend
npm install
npm install react-router
npm install --save-dev vitest jsdom '@testing-library/react' '@testing-library/dom'
npm pkg set name=exam-frontend scripts.test="vitest run"
Write-Host 'Setup finished.'
