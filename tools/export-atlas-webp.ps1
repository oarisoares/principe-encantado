param(
  [Parameter(Mandatory=$true)][string]$AtlasPath,
  [Parameter(Mandatory=$true)][string]$OutputDirectory,
  [int]$GridSize = 4,
  [int]$CellSize = 128
)

$ErrorActionPreference = 'Stop'

function Invoke-SharpCli {
  param([string[]]$Arguments)
  & npx --yes sharp-cli @Arguments
  if ($LASTEXITCODE -ne 0) { throw "sharp-cli failed with exit code $LASTEXITCODE." }
}

$atlas = [IO.Path]::GetFullPath($AtlasPath)
$destination = [IO.Path]::GetFullPath($OutputDirectory)
if (-not (Test-Path -LiteralPath $atlas)) { throw "Atlas not found: $atlas" }
if (Test-Path -LiteralPath $destination) { throw "Refusing to overwrite output directory: $destination" }

$expectedSize = $GridSize * $CellSize
try {
  Add-Type -AssemblyName System.Drawing.Common -ErrorAction Stop
} catch {
  # Windows PowerShell 5.1 supplies these types in System.Drawing instead.
  Add-Type -AssemblyName System.Drawing -ErrorAction Stop
}
$source = [System.Drawing.Bitmap]::FromFile($atlas)
try {
  if ($source.Width -ne $expectedSize -or $source.Height -ne $expectedSize) {
    throw "Expected ${expectedSize}x${expectedSize} atlas, got $($source.Width)x$($source.Height)."
  }
} finally {
  $source.Dispose()
}

$frameNames = @(
  '00-idle0', '01-idle1', '02-idle2', '03-idle3',
  '04-walk0', '05-walk1', '06-walk2', '07-walk3',
  '08-launch', '09-rise', '10-apex', '11-fall',
  '12-land0', '13-land1', '14-rest', '15-hurt'
)

New-Item -ItemType Directory -Path $destination | Out-Null
$framesDirectory = Join-Path $destination 'frames'
New-Item -ItemType Directory -Path $framesDirectory | Out-Null
$temporaryDirectory = Join-Path ([IO.Path]::GetTempPath()) ("principe-webp-" + [Guid]::NewGuid().ToString('N'))
New-Item -ItemType Directory -Path $temporaryDirectory | Out-Null

try {
  $temporaryAtlas = Join-Path $temporaryDirectory 'atlas.png'
  Copy-Item -LiteralPath $atlas -Destination $temporaryAtlas
  Invoke-SharpCli -Arguments @(
    "--input=$temporaryAtlas", "--output=$destination", '--format=webp', '--lossless', '--exact',
    'resize', "$expectedSize", "$expectedSize"
  )
  $exportedAtlas = Join-Path $destination 'atlas.webp'
  if (-not (Test-Path -LiteralPath $exportedAtlas)) { throw 'atlas.webp was not created.' }

  for ($index = 0; $index -lt $frameNames.Count; $index++) {
    $temporaryFrame = Join-Path $temporaryDirectory ("frame-{0:D2}.png" -f $index)
    Copy-Item -LiteralPath $atlas -Destination $temporaryFrame
    $row = [Math]::Floor($index / $GridSize)
    $column = $index % $GridSize
    Invoke-SharpCli -Arguments @(
      "--input=$temporaryFrame", "--output=$framesDirectory", '--format=webp', '--lossless', '--exact',
      'extract', "$($row * $CellSize)", "$($column * $CellSize)", "$CellSize", "$CellSize"
    )
    $expectedFrame = Join-Path $framesDirectory ("frame-{0:D2}.webp" -f $index)
    if (-not (Test-Path -LiteralPath $expectedFrame)) { throw "Expected output frame missing: $expectedFrame" }
    Rename-Item -LiteralPath $expectedFrame -NewName ($frameNames[$index] + '.webp')
  }
} finally {
  if (Test-Path -LiteralPath $temporaryDirectory) { Remove-Item -LiteralPath $temporaryDirectory -Recurse -Force }
}

$outputs = Get-ChildItem -LiteralPath $destination -Recurse -File
if ($outputs.Count -ne 17) { throw "Expected 17 WebP outputs, found $($outputs.Count)." }
[pscustomobject]@{
  Atlas = $exportedAtlas
  Frames = $frameNames | ForEach-Object { Join-Path $framesDirectory ($_.ToString() + '.webp') }
  Count = $outputs.Count
  Lossless = $true
} | ConvertTo-Json -Depth 3
