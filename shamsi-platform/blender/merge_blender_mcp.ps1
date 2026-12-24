$ErrorActionPreference = 'Stop'
$p = "$env:LOCALAPPDATA\Claude-Data\claude_pzs8sxrjxfjjc\claude_desktop_config.json"
$bak = "$p.bak.$(Get-Date -Format yyyyMMdd-HHmmss)"
Copy-Item -LiteralPath $p -Destination $bak
Write-Host "Backup: $bak"

$j = Get-Content -LiteralPath $p -Raw | ConvertFrom-Json
$blender = [PSCustomObject]@{ command = 'uvx'; args = [object[]]@('mcp-for-blender') }
if (-not $j.PSObject.Properties['mcpServers']) {
  $j | Add-Member -NotePropertyName mcpServers -NotePropertyValue ([PSCustomObject]@{ blender = $blender }) -Force
  Write-Host "mcpServers created with 'blender'."
} elseif (-not $j.mcpServers.PSObject.Properties['blender']) {
  $j.mcpServers | Add-Member -NotePropertyName blender -NotePropertyValue $blender -Force
  Write-Host "blender added under existing mcpServers."
} else {
  Write-Host "blender already present - left unchanged."
}
$j | ConvertTo-Json -Depth 12 | Set-Content -LiteralPath $p -Encoding utf8 -NoNewline

# validate
$check = Get-Content -LiteralPath $p -Raw | ConvertFrom-Json
Write-Host "Valid JSON. mcpServers = $($check.mcpServers | ConvertTo-Json -Compress)"
