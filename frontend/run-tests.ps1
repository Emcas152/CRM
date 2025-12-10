# Test Runner Script para CRM Spa Médico
# Ejecuta diferentes tipos de tests con opciones configurables

param(
    [Parameter(Position=0)]
    [ValidateSet('all', 'services', 'integration', 'coverage', 'ci', 'watch', 'help')]
    [string]$TestType = 'all',
    
    [Parameter()]
    [switch]$Headless,
    
    [Parameter()]
    [switch]$NoCoverage,
    
    [Parameter()]
    [switch]$Verbose
)

# Colores para output
function Write-ColorOutput {
    param([string]$Message, [string]$Color = 'White')
    Write-Host $Message -ForegroundColor $Color
}

function Show-Help {
    Write-ColorOutput "`n=== CRM Test Runner ===" "Cyan"
    Write-ColorOutput "`nUso: .\run-tests.ps1 [tipo] [opciones]`n" "Yellow"
    
    Write-ColorOutput "Tipos de Tests:" "Green"
    Write-ColorOutput "  all          - Ejecuta todos los tests (default)" "White"
    Write-ColorOutput "  services     - Solo tests de servicios" "White"
    Write-ColorOutput "  integration  - Solo tests de integración" "White"
    Write-ColorOutput "  coverage     - Tests con reporte de cobertura" "White"
    Write-ColorOutput "  ci           - Modo CI/CD (headless + coverage)" "White"
    Write-ColorOutput "  watch        - Modo watch (re-ejecuta al cambiar archivos)" "White"
    Write-ColorOutput "  help         - Muestra esta ayuda" "White"
    
    Write-ColorOutput "`nOpciones:" "Green"
    Write-ColorOutput "  -Headless    - Ejecuta en modo headless (sin UI)" "White"
    Write-ColorOutput "  -NoCoverage  - Omite generación de cobertura" "White"
    Write-ColorOutput "  -Verbose     - Output detallado" "White"
    
    Write-ColorOutput "`nEjemplos:" "Green"
    Write-ColorOutput "  .\run-tests.ps1                      # Ejecuta todos los tests" "White"
    Write-ColorOutput "  .\run-tests.ps1 services -Headless   # Tests de servicios sin UI" "White"
    Write-ColorOutput "  .\run-tests.ps1 coverage             # Tests con cobertura" "White"
    Write-ColorOutput "  .\run-tests.ps1 ci                   # Modo CI/CD completo" "White"
    Write-ColorOutput "  .\run-tests.ps1 watch                # Modo desarrollo (watch)" "White"
    Write-ColorOutput ""
}

function Test-Prerequisites {
    Write-ColorOutput "`n[Verificando prerequisitos...]" "Cyan"
    
    # Check Node
    try {
        $nodeVersion = node --version
        Write-ColorOutput "✓ Node.js: $nodeVersion" "Green"
    } catch {
        Write-ColorOutput "✗ Node.js no encontrado. Por favor instala Node.js." "Red"
        exit 1
    }
    
    # Check npm
    try {
        $npmVersion = npm --version
        Write-ColorOutput "✓ npm: v$npmVersion" "Green"
    } catch {
        Write-ColorOutput "✗ npm no encontrado." "Red"
        exit 1
    }
    
    # Check Angular CLI
    try {
        $ngVersion = ng version 2>&1 | Select-String "Angular CLI" | Out-String
        Write-ColorOutput "✓ Angular CLI instalado" "Green"
    } catch {
        Write-ColorOutput "! Angular CLI no encontrado. Intentando instalar..." "Yellow"
        npm install -g @angular/cli
    }
    
    # Check node_modules
    if (-not (Test-Path "node_modules")) {
        Write-ColorOutput "! node_modules no encontrado. Instalando dependencias..." "Yellow"
        npm install
    } else {
        Write-ColorOutput "✓ Dependencias instaladas" "Green"
    }
}

function Run-Tests {
    param([string]$Command)
    
    Write-ColorOutput "`n[Ejecutando tests...]`n" "Cyan"
    
    if ($Verbose) {
        Write-ColorOutput "Comando: $Command" "Gray"
    }
    
    $startTime = Get-Date
    
    try {
        Invoke-Expression $Command
        $exitCode = $LASTEXITCODE
        
        $endTime = Get-Date
        $duration = $endTime - $startTime
        
        Write-ColorOutput "`n[Tests completados en $($duration.TotalSeconds.ToString('F2')) segundos]" "Cyan"
        
        if ($exitCode -eq 0) {
            Write-ColorOutput "✓ TODOS LOS TESTS PASARON" "Green"
        } else {
            Write-ColorOutput "✗ ALGUNOS TESTS FALLARON" "Red"
            exit $exitCode
        }
    } catch {
        Write-ColorOutput "`n✗ Error ejecutando tests: $_" "Red"
        exit 1
    }
}

function Open-CoverageReport {
    $coveragePath = "coverage/index.html"
    if (Test-Path $coveragePath) {
        Write-ColorOutput "`n[Abriendo reporte de cobertura...]" "Cyan"
        Start-Process $coveragePath
    } else {
        Write-ColorOutput "! Reporte de cobertura no encontrado en: $coveragePath" "Yellow"
    }
}

# Main execution
Clear-Host
Write-ColorOutput @"
╔════════════════════════════════════════╗
║     CRM Spa Médico - Test Runner      ║
╚════════════════════════════════════════╝
"@ "Cyan"

if ($TestType -eq 'help') {
    Show-Help
    exit 0
}

Test-Prerequisites

$baseCommand = "npm test"
$headlessFlag = if ($Headless -or $TestType -eq 'ci') { " -- --browsers=ChromeHeadless" } else { "" }
$coverageFlag = if (-not $NoCoverage -and ($TestType -eq 'coverage' -or $TestType -eq 'ci')) { " --code-coverage" } else { "" }
$watchFlag = if ($TestType -eq 'watch') { " --watch=true" } else { " --watch=false" }

switch ($TestType) {
    'all' {
        Write-ColorOutput "`nEjecutando TODOS los tests..." "Yellow"
        $command = "ng test$headlessFlag$watchFlag$coverageFlag"
        Run-Tests $command
    }
    
    'services' {
        Write-ColorOutput "`nEjecutando tests de SERVICIOS..." "Yellow"
        $command = "ng test --include='**/services/*.spec.ts'$headlessFlag$watchFlag$coverageFlag"
        Run-Tests $command
    }
    
    'integration' {
        Write-ColorOutput "`nEjecutando tests de INTEGRACIÓN..." "Yellow"
        $command = "ng test --include='**/integration.spec.ts'$headlessFlag$watchFlag$coverageFlag"
        Run-Tests $command
    }
    
    'coverage' {
        Write-ColorOutput "`nEjecutando tests con COBERTURA..." "Yellow"
        $command = "ng test --code-coverage --watch=false --browsers=ChromeHeadless"
        Run-Tests $command
        Open-CoverageReport
    }
    
    'ci' {
        Write-ColorOutput "`nEjecutando en modo CI/CD..." "Yellow"
        $command = "ng test --watch=false --code-coverage --browsers=ChromeHeadless"
        Run-Tests $command
        
        # Mostrar resumen de cobertura
        if (Test-Path "coverage/coverage-summary.json") {
            Write-ColorOutput "`n[Resumen de Cobertura]" "Cyan"
            $coverage = Get-Content "coverage/coverage-summary.json" | ConvertFrom-Json
            $total = $coverage.total
            Write-ColorOutput "  Statements: $($total.statements.pct)%" "White"
            Write-ColorOutput "  Branches:   $($total.branches.pct)%" "White"
            Write-ColorOutput "  Functions:  $($total.functions.pct)%" "White"
            Write-ColorOutput "  Lines:      $($total.lines.pct)%" "White"
        }
    }
    
    'watch' {
        Write-ColorOutput "`nEjecutando en modo WATCH (desarrollo)..." "Yellow"
        Write-ColorOutput "Los tests se re-ejecutarán automáticamente al modificar archivos.`n" "Gray"
        $command = "ng test --watch=true"
        Run-Tests $command
    }
    
    default {
        Write-ColorOutput "Tipo de test desconocido: $TestType" "Red"
        Show-Help
        exit 1
    }
}

Write-ColorOutput "`n[Finalizado]`n" "Cyan"
