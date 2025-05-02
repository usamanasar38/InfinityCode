# Windows PowerShell script to bootstrap Next.js project with .env setup

# Use current directory as project path
$projectPath = Get-Location

# Validate the directory
if (-Not (Test-Path $projectPath -PathType Container)) {
    Write-Host "Error: Directory does not exist." -ForegroundColor Red
    exit 1
}

# Check if Node.js is installed and version >= 20
try {
    $nodeVersion = & node -v 2>$null
    if ($nodeVersion -match "v(\d+)\.") {
        $majorVersion = [int]$matches[1]
        if ($majorVersion -lt 20) {
            Write-Host "Node.js version 20 or higher is required. Found version $nodeVersion" -ForegroundColor Red
            exit 1
        } else {
            Write-Host "Node.js version $nodeVersion detected." -ForegroundColor Green
        }
    } else {
        Write-Host "Unable to determine Node.js version." -ForegroundColor Red
        exit 1
    }
} catch {
    Write-Host "Node.js is not installed. Please install Node.js version 20 or higher." -ForegroundColor Red
    exit 1
}

$envFile = Join-Path $projectPath ".env"
$requiredVars = @("OPENAI_API_KEY", "FLUENT_TARGET_DIR", "AUTH_ALIAS")
$existingVars = @{}
$envVars = @{}

# Load existing .env values if file exists
if (Test-Path $envFile) {
    Write-Host "Found existing .env file. Checking current values..."
    $lines = Get-Content $envFile
    foreach ($line in $lines) {
        if ($line -match "^([^=]+)=(.*)$") {
            $existingVars[$matches[1]] = $matches[2]
        }
    }
}

# Prompt for each variable with current value shown, and update if needed
foreach ($key in $requiredVars) {
    $existing = if ($existingVars.ContainsKey($key)) { $existingVars[$key] } else { "" }
    if ($existing -ne "") {
        $prompt = "Enter ${key} (current: ${existing}):"
    } else {
        $prompt = "Enter ${key}:"
    }
    $input = Read-Host $prompt
    if ($input -eq "") {
        $envVars[$key] = $existing
    } else {
        $envVars[$key] = $input
    }

    # Validate FLUENT_TARGET_DIR is a directory
    if ($key -eq "FLUENT_TARGET_DIR") {
        while (-Not (Test-Path $envVars[$key] -PathType Container)) {
            Write-Host "The path '$($envVars[$key])' is not a valid directory. Please enter a valid directory path." -ForegroundColor Yellow
            $envVars[$key] = Read-Host "Enter a valid directory for ${key}"
        }
    }
}

# Overwrite .env file with updated values
$envContent = $requiredVars | ForEach-Object { "$_=$($envVars[$_])" } | Out-String
$envContent.Trim() | Set-Content -Path $envFile -Encoding UTF8
Write-Host ".env file updated successfully."

# Run npm install and dev
Set-Location $projectPath
Write-Host "Installing dependencies..."
pnpm i
Write-Host "Starting development server..."
npm run dev
