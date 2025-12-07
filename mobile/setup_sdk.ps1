$ErrorActionPreference = "Stop"

# Extract
Write-Host "Extracting tools..."
Expand-Archive "C:\Android\tools.zip" -DestinationPath "C:\Android" -Force

# Restructure for sdkmanager requirement (cmdline-tools/latest/bin)
Write-Host "Restructuring directories..."
$Source = "C:\Android\cmdline-tools"
$Dest = "C:\Android\cmdline-tools\latest"

# Rename extracted folder to temp name to avoid conflict
if (Test-Path $Source) {
    Rename-Item $Source "tools_temp"
    New-Item -ItemType Directory -Force -Path $Source | Out-Null
    Move-Item "C:\Android\tools_temp" $Dest -Force
}

# Set Environment Variables
Write-Host "Setting Environment Variables..."
[System.Environment]::SetEnvironmentVariable("ANDROID_HOME", "C:\Android", "User")
$CurrentPath = [System.Environment]::GetEnvironmentVariable("Path", "User")
# Check if already in path to avoid duplication
if ($CurrentPath -notlike "*C:\Android\cmdline-tools\latest\bin*") {
    $NewPath = "$CurrentPath;C:\Android\cmdline-tools\latest\bin;C:\Android\platform-tools"
    [System.Environment]::SetEnvironmentVariable("Path", $NewPath, "User")
}

Write-Host "SDK Setup Complete."
