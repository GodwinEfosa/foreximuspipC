
$ErrorActionPreference = "Stop"

$srcDir = Join-Path $PSScriptRoot "..\Truck frames"
$destDir = Join-Path $PSScriptRoot "..\assets\frames"

Write-Host "Source directory: $srcDir"
Write-Host "Destination directory: $destDir"

# Clean destination
if (Test-Path $destDir) {
    Get-ChildItem -Path $destDir -File | Where-Object { $_.Name -ne ".gitkeep" } | Remove-Item -Force
} else {
    New-Item -ItemType Directory -Path $destDir -Force | Out-Null
}

# Get and sort source files
$sourceFiles = Get-ChildItem -Path $srcDir -Filter "*.jpg" | ForEach-Object {
    $match = [regex]::Match($_.Name, 'ezgif-frame-(\d+)\.jpg')
    if ($match.Success) {
        [PSCustomObject]@{
            FileInfo = $_
            Number = [int]$match.Groups[1].Value
        }
    }
} | Sort-Object Number

Write-Host "Found $($sourceFiles.Count) source files"

# Copy and rename
for ($i = 0; $i -lt $sourceFiles.Count; $i++) {
    $item = $sourceFiles[$i]
    $newNumber = $i + 1
    $newFileName = "frame_{0:D4}.jpg" -f $newNumber
    $destPath = Join-Path $destDir $newFileName
    Copy-Item -Path $item.FileInfo.FullName -Destination $destPath
    Write-Host ("Copied {0} -> {1}" -f $item.FileInfo.Name, $newFileName)
}

# Verify
$destFiles = Get-ChildItem -Path $destDir -Filter "frame_*.jpg"
Write-Host "`nVerification: $($destFiles.Count) files in destination"

$destNumbers = $destFiles | ForEach-Object {
    $match = [regex]::Match($_.Name, 'frame_(\d+)\.jpg')
    if ($match.Success) { [int]$match.Groups[1].Value }
} | Sort-Object

Write-Host "First 5 numbers: $($destNumbers[0..4] -join ', ')"
Write-Host "Last 5 numbers: $($destNumbers[-5..-1] -join ', ')"
