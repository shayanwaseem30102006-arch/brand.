
param([Parameter(ValueFromPipeline=$true)][string]$InputData, [string]$Prompt)
$FullText = "$Prompt`n`nCODE CONTEXT:`n$InputData"
$Body = @{ contents = @(@{ parts = @(@{ text = $FullText }) }) } | ConvertTo-Json -Depth 10
try {
    $Response = Invoke-RestMethod -Uri "https://generativelanguage.googleapis.com/v1/models/gemini-pro:generateContent?key=$($env:GEMINI_API_KEY)" -Method Post -ContentType "application/json" -Body ([System.Text.Encoding]::UTF8.GetBytes($Body))
    $Response.candidates[0].content.parts[0].text
} catch {
    Write-Host "Error: $($_.Exception.Message)" -ForegroundColor Red
}
