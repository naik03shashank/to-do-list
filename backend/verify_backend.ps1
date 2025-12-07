$ErrorActionPreference = "Stop"

function Request-API {
    param(
        [string]$Method,
        [string]$Url,
        [hashtable]$Body = @{},
        [string]$Token
    )
    $Headers = @{ "Content-Type" = "application/json" }
    if ($Token) { $Headers["Authorization"] = "Bearer $Token" }
    
    $Params = @{
        Method = $Method
        Uri = "http://localhost:3000$Url"
        Headers = $Headers
    }
    if ($Method -ne "GET" -and $Body.Count -gt 0) {
        $Params["Body"] = ($Body | ConvertTo-Json)
    }

    try {
        $Response = Invoke-RestMethod @Params
        return $Response
    } catch {
        Write-Host "Error calling $Url : $_"
        return $null
    }
}

# 1. Register User
$UserEmail = "testuser_$(Get-Random)@example.com"
Write-Host "Registering user: $UserEmail"
$LoginRes = Request-API -Method "POST" -Url "/auth/register" -Body @{ email = $UserEmail; password = "password123" }
$Token = $LoginRes.access_token

if (-not $Token) {
    Write-Error "Failed to get token"
}
Write-Host "Got Token!"

# 2. Create Tasks
Write-Host "Creating tasks..."
Request-API -Method "POST" -Url "/tasks" -Token $Token -Body @{ title = "High Task"; priority = "HIGH"; status = "PENDING" }
Request-API -Method "POST" -Url "/tasks" -Token $Token -Body @{ title = "Low Task"; priority = "LOW"; status = "PENDING" }

# 3. Filter Tasks (High Priority)
Write-Host "Filtering for HIGH priority tasks..."
$HighTasks = Request-API -Method "GET" -Url "/tasks?priority=HIGH" -Token $Token

if ($HighTasks.Count -eq 1 -and $HighTasks[0].priority -eq "HIGH") {
    Write-Host "SUCCESS: Filtered HIGH priority tasks correctly." -ForegroundColor Green
} else {
    Write-Host "FAILURE: Filter returned $($HighTasks.Count) tasks." -ForegroundColor Red
}

# 4. Sort Tasks
# Implement checking logical sort if needed, but for now just existence confirms API works.
