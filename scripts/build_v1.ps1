param(
    [string]$DownloadBaseUrl = "",
    [string]$ReleaseNotes = "Lançamento V1 do TidyFlow."
)

$ErrorActionPreference = 'Stop'
$ProgressPreference = 'SilentlyContinue'

$ProjectRoot = Split-Path -Parent $PSScriptRoot
$PkgJson = Get-Content -LiteralPath (Join-Path $ProjectRoot 'package.json') -Raw -Encoding UTF8 | ConvertFrom-Json
$Version = [string]$PkgJson.version
if (-not $Version) { throw "Versão não encontrada em package.json" }

$DistDir = Join-Path $ProjectRoot 'dist\v1'
$BundleDir = Join-Path $DistDir 'com.tidyflow'
$InstallerRoot = Join-Path $DistDir ("TidyFlow_v{0}_Installer" -f $Version)
$InstallerExtDir = Join-Path $InstallerRoot 'com.tidyflow'
$ZipOut = Join-Path $DistDir ("TidyFlow_v{0}_Installer.zip" -f $Version)
$ZxpOut = Join-Path $DistDir ("TidyFlow_v{0}.zxp" -f $Version)
$ManifestOut = Join-Path $DistDir 'latest.json'

Write-Host "============================================================" -ForegroundColor Cyan
Write-Host ("  TidyFlow v{0} - Build de Distribuicao (ZXP + Instalador) " -f $Version) -ForegroundColor Cyan
Write-Host "============================================================" -ForegroundColor Cyan

if (Test-Path -LiteralPath $DistDir) {
    Remove-Item -LiteralPath $DistDir -Recurse -Force
}

New-Item -ItemType Directory -Force -Path $BundleDir | Out-Null
New-Item -ItemType Directory -Force -Path (Join-Path $BundleDir 'CSXS') | Out-Null
New-Item -ItemType Directory -Force -Path (Join-Path $BundleDir 'client\presets') | Out-Null
New-Item -ItemType Directory -Force -Path (Join-Path $BundleDir 'client\theme') | Out-Null
New-Item -ItemType Directory -Force -Path (Join-Path $BundleDir 'host') | Out-Null
New-Item -ItemType Directory -Force -Path (Join-Path $BundleDir 'scripts') | Out-Null

# 1. Sincronizar versao no CSXS/manifest.xml do bundle
$Utf8NoBom = New-Object System.Text.UTF8Encoding($false)
$ManifestContent = Get-Content -LiteralPath (Join-Path $ProjectRoot 'CSXS\manifest.xml') -Raw -Encoding UTF8
$ManifestContent = [regex]::Replace($ManifestContent, 'ExtensionBundleVersion="[^"]+"', ('ExtensionBundleVersion="{0}"' -f $Version))
$ManifestContent = [regex]::Replace($ManifestContent, '(<Extension Id="com\.tidyflow[^"]*" Version=")[^"]+(")', ('${1}' + $Version + '${2}'))
[System.IO.File]::WriteAllText((Join-Path $BundleDir 'CSXS\manifest.xml'), $ManifestContent, $Utf8NoBom)

# Copiar arquivos limpos da extensao (sem arquivos de teste, debug ou lixo)
Copy-Item -Path (Join-Path $ProjectRoot 'client\*.html') -Destination (Join-Path $BundleDir 'client') -Force
Copy-Item -Path (Join-Path $ProjectRoot 'client\*.css') -Destination (Join-Path $BundleDir 'client') -Force
Copy-Item -Path (Join-Path $ProjectRoot 'client\*.js') -Destination (Join-Path $BundleDir 'client') -Force
Copy-Item -Path (Join-Path $ProjectRoot 'client\presets\default_preset.json') -Destination (Join-Path $BundleDir 'client\presets\default_preset.json') -Force
Copy-Item -Path (Join-Path $ProjectRoot 'client\theme\tokens.css') -Destination (Join-Path $BundleDir 'client\theme\tokens.css') -Force
Copy-Item -Path (Join-Path $ProjectRoot 'host\*.jsx') -Destination (Join-Path $BundleDir 'host') -Force

# Enxugar studio-overrides.css para producao: remove seletores .tf-force-* usados apenas no Design Studio
$SrcOverrides = Join-Path $ProjectRoot 'client\theme\studio-overrides.css'
$DstOverrides = Join-Path $BundleDir 'client\theme\studio-overrides.css'
if (Test-Path -LiteralPath $SrcOverrides) {
    $stripJs = @"
const fs = require('fs');
const src = fs.readFileSync(process.argv[1], 'utf8');
const out = [];
for (const rawLine of src.split(/\r?\n/)) {
  const line = rawLine.trim();
  if (!line || line.startsWith('/*')) continue;
  const braceIdx = line.indexOf('{');
  if (braceIdx === -1) { out.push(line); continue; }
  const selPart = line.slice(0, braceIdx);
  const bodyPart = line.slice(braceIdx);
  const kept = selPart.split(',').map(s => s.trim()).filter(s => s && !s.includes('tf-force-'));
  if (kept.length > 0) out.push(kept.join(', ') + ' ' + bodyPart);
}
fs.writeFileSync(process.argv[2], '/* TidyFlow Production Overrides */\n' + out.join('\n') + '\n', 'utf8');
"@
    & node -e $stripJs $SrcOverrides $DstOverrides
    $origKb = [math]::Round((Get-Item -LiteralPath $SrcOverrides).Length / 1KB, 1)
    $cleanKb = [math]::Round((Get-Item -LiteralPath $DstOverrides).Length / 1KB, 1)
    Write-Host ("[OK] studio-overrides.css otimizado: {0} KB -> {1} KB" -f $origKb, $cleanKb) -ForegroundColor Green
}

foreach ($helperFile in @('resize_window.ps1', 'TidyFlowWinApi.dll')) {
    $srcHelper = Join-Path $ProjectRoot ("scripts\" + $helperFile)
    if (Test-Path -LiteralPath $srcHelper) {
        Copy-Item -LiteralPath $srcHelper -Destination (Join-Path $BundleDir ("scripts\" + $helperFile)) -Force
    }
}

Write-Host "[1/4] Bundle limpo preparado em: $BundleDir" -ForegroundColor Green

# 2. Montar pacote One-Click Installer (Windows)
New-Item -ItemType Directory -Force -Path $InstallerRoot | Out-Null
Copy-Item -Path $BundleDir -Destination $InstallerExtDir -Recurse -Force

$InstallPs1Content = @"
`$ErrorActionPreference = 'Stop'
`$ProgressPreference = 'SilentlyContinue'
Write-Host "============================================================" -ForegroundColor Cyan
Write-Host "  Instalador TidyFlow v$Version (After Effects & Premiere Pro) " -ForegroundColor Cyan
Write-Host "============================================================" -ForegroundColor Cyan

# 1. Habilitar PlayerDebugMode para CSXS.8 ate CSXS.16
foreach (`$v in 8..16) {
    `$regPath = "HKCU:\Software\Adobe\CSXS.`$v"
    if (-not (Test-Path -LiteralPath `$regPath)) {
        New-Item -Path `$regPath -Force | Out-Null
    }
    Set-ItemProperty -LiteralPath `$regPath -Name 'PlayerDebugMode' -Value '1' -Type String -Force
}
Write-Host "[OK] Registro Adobe CEP (PlayerDebugMode) configurado." -ForegroundColor Green

# 2. Copiar extensao para %APPDATA%\Adobe\CEP\extensions\com.tidyflow
`$TargetDir = Join-Path `$env:APPDATA 'Adobe\CEP\extensions\com.tidyflow'
`$SourceDir = Join-Path `$PSScriptRoot 'com.tidyflow'

if (Test-Path -LiteralPath `$TargetDir) {
    Remove-Item -LiteralPath `$TargetDir -Recurse -Force
}
New-Item -ItemType Directory -Force -Path (Split-Path -Parent `$TargetDir) | Out-Null
Copy-Item -LiteralPath `$SourceDir -Destination `$TargetDir -Recurse -Force

Write-Host "[OK] TidyFlow v$Version instalado em: `$TargetDir" -ForegroundColor Green
Write-Host ""
Write-Host "Instalacao concluida! Reinicie o After Effects ou Premiere Pro e acesse:" -ForegroundColor Yellow
Write-Host "  Janela > Extensoes > TidyFlow" -ForegroundColor White
"@

Set-Content -Path (Join-Path $InstallerRoot 'install.ps1') -Value $InstallPs1Content -Encoding UTF8

$InstallBatContent = "@echo off`r`npowershell.exe -NoProfile -ExecutionPolicy Bypass -File `"%~dp0install.ps1`"`r`npause`r`n"
Set-Content -Path (Join-Path $InstallerRoot 'Instalar_TidyFlow.bat') -Value $InstallBatContent -Encoding ASCII

Compress-Archive -Path "$InstallerRoot\*" -DestinationPath $ZipOut -Force
Write-Host "[2/4] Instalador One-Click ZIP gerado em: $ZipOut" -ForegroundColor Green

# 3. Gerar pacote .ZXP (assinado se ZXPSignCmd.exe estiver disponivel)
$ZxpTool = Get-Command 'ZXPSignCmd.exe' -ErrorAction SilentlyContinue
if (-not $ZxpTool) {
    $LocalZxpTool = Join-Path $ProjectRoot 'scripts\tools\ZXPSignCmd.exe'
    if (Test-Path -LiteralPath $LocalZxpTool) {
        $ZxpTool = $LocalZxpTool
    }
}

if ($ZxpTool) {
    $CertFile = Join-Path $DistDir 'tidyflow_cert.p12'
    $CertPass = 'tidyflow_v1'
    & $ZxpTool -selfSignedCert BR SP "GUIMICSIK" "TidyFlow" $CertPass $CertFile | Out-Null
    & $ZxpTool -sign $BundleDir $ZxpOut $CertFile $CertPass | Out-Null
    Remove-Item -LiteralPath $CertFile -Force -ErrorAction SilentlyContinue
    Write-Host "[3/4] Arquivo ZXP assinado gerado em: $ZxpOut" -ForegroundColor Green
} else {
    $UnsignedZip = Join-Path $DistDir ("TidyFlow_v{0}_unsigned.zip" -f $Version)
    Compress-Archive -Path "$BundleDir\*" -DestinationPath $UnsignedZip -Force
    Copy-Item -LiteralPath $UnsignedZip -Destination $ZxpOut -Force
    Remove-Item -LiteralPath $UnsignedZip -Force
    Write-Host "[3/4] Pacote ZXP gerado em: $ZxpOut (coloque ZXPSignCmd.exe em scripts\tools\ para assinatura criptografica)" -ForegroundColor Yellow
}

# 4. Gerar latest.json com SHA-256 do .zxp para o sistema de Auto-Update
$ZxpHash = (Get-FileHash -LiteralPath $ZxpOut -Algorithm SHA256).Hash.ToLowerInvariant()
$ZxpName = Split-Path -Leaf $ZxpOut
$BaseClean = $DownloadBaseUrl.TrimEnd('/')
$DownloadUrl = if ($BaseClean) { "$BaseClean/$ZxpName" } else { "https://SEU_SITE_AQUI/tidyflow/$ZxpName" }

$LatestObj = [ordered]@{
    version      = $Version
    releasedAt   = (Get-Date -Format 'yyyy-MM-dd')
    downloadUrl  = $DownloadUrl
    releaseNotes = $ReleaseNotes
    sha256       = $ZxpHash
}
$LatestJson = $LatestObj | ConvertTo-Json -Depth 4
[System.IO.File]::WriteAllText($ManifestOut, $LatestJson, $Utf8NoBom)

$ZxpKb = [math]::Round((Get-Item -LiteralPath $ZxpOut).Length / 1KB, 1)
Write-Host "[4/4] Manifesto latest.json gerado em: $ManifestOut" -ForegroundColor Green
Write-Host ""
Write-Host ("Build v{0} finalizado! ZXP: {1} KB | SHA-256: {2}" -f $Version, $ZxpKb, $ZxpHash) -ForegroundColor Cyan
