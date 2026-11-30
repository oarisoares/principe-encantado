param(
  [Parameter(Mandatory=$true)][string]$AtlasPath,
  [int]$GridSize = 4,
  [int]$CellSize = 128,
  [int]$ExpectedAnchorY = 116,
  [switch]$AllowDuplicateFrames
)

try {
  Add-Type -AssemblyName System.Drawing.Common -ErrorAction Stop
} catch {
  # Windows PowerShell 5.1 supplies these types in System.Drawing instead.
  Add-Type -AssemblyName System.Drawing -ErrorAction Stop
}

$bitmap = [System.Drawing.Bitmap]::FromFile($AtlasPath)
try {
  $expectedSize = $GridSize * $CellSize
  $dimensionValid = $bitmap.Width -eq $expectedSize -and $bitmap.Height -eq $expectedSize
  $rect = [System.Drawing.Rectangle]::new(0, 0, $bitmap.Width, $bitmap.Height)
  $data = $bitmap.LockBits(
    $rect,
    [System.Drawing.Imaging.ImageLockMode]::ReadOnly,
    [System.Drawing.Imaging.PixelFormat]::Format32bppArgb
  )
  try {
    $stride = [Math]::Abs($data.Stride)
    $bytes = [byte[]]::new($stride * $bitmap.Height)
    [Runtime.InteropServices.Marshal]::Copy($data.Scan0, $bytes, 0, $bytes.Length)
  } finally {
    $bitmap.UnlockBits($data)
  }

  $frames = @()
  $hashGroups = @{}
  for ($index = 0; $index -lt $GridSize * $GridSize; $index++) {
    $column = $index % $GridSize
    $row = [Math]::Floor($index / $GridSize)
    $left = $column * $CellSize
    $top = $row * $CellSize
    $right = [Math]::Min($left + $CellSize, $bitmap.Width)
    $bottom = [Math]::Min($top + $CellSize, $bitmap.Height)
    $minX = $right
    $minY = $bottom
    $maxX = -1
    $maxY = -1
    $alphaPixels = 0
    [uint32]$hash = 2166136261
    for ($y = $top; $y -lt $bottom; $y++) {
      $rowOffset = $y * $stride
      for ($x = $left; $x -lt $right; $x++) {
        $pixelOffset = $rowOffset + $x * 4
        for ($channel = 0; $channel -lt 4; $channel++) {
          $hash = [uint32](([uint64](($hash -bxor $bytes[$pixelOffset + $channel])) * 16777619) -band 0xffffffffL)
        }
        if ($bytes[$pixelOffset + 3] -eq 0) { continue }
        $alphaPixels++
        if ($x -lt $minX) { $minX = $x }
        if ($x -gt $maxX) { $maxX = $x }
        if ($y -lt $minY) { $minY = $y }
        if ($y -gt $maxY) { $maxY = $y }
      }
    }
    $relativeSupportY = if ($alphaPixels) { $maxY - $top } else { $null }
    $hashText = $hash.ToString('x8')
    if (-not $hashGroups.ContainsKey($hashText)) { $hashGroups[$hashText] = @() }
    $hashGroups[$hashText] += $index
    $frames += [pscustomobject]@{
      Index = $index
      AlphaPixels = $alphaPixels
      Empty = $alphaPixels -eq 0
      SupportY = $relativeSupportY
      AnchorValid = $relativeSupportY -eq $ExpectedAnchorY
      Bounds = if ($alphaPixels) {
        [pscustomobject]@{
          MinX = $minX - $left
          MinY = $minY - $top
          MaxX = $maxX - $left
          MaxY = $maxY - $top
          Width = $maxX - $minX + 1
          Height = $maxY - $minY + 1
        }
      } else { $null }
      PixelHash = $hashText
    }
  }

  $duplicates = @($hashGroups.GetEnumerator() | Where-Object { $_.Value.Count -gt 1 } | ForEach-Object {
    [pscustomobject]@{ PixelHash = $_.Key; Frames = @($_.Value) }
  })
  $emptyFrames = @($frames | Where-Object Empty | ForEach-Object Index)
  $anchorFailures = @($frames | Where-Object { -not $_.AnchorValid } | ForEach-Object Index)
  $valid = $dimensionValid -and $emptyFrames.Count -eq 0 -and $anchorFailures.Count -eq 0 -and ($AllowDuplicateFrames -or $duplicates.Count -eq 0)
  [pscustomobject]@{
    File = [IO.Path]::GetFullPath($AtlasPath)
    Width = $bitmap.Width
    Height = $bitmap.Height
    ExpectedSize = $expectedSize
    DimensionValid = $dimensionValid
    ExpectedAnchorY = $ExpectedAnchorY
    EmptyFrames = $emptyFrames
    AnchorFailures = $anchorFailures
    DuplicateGroups = $duplicates
    Frames = $frames
    Valid = $valid
  } | ConvertTo-Json -Depth 7
  if (-not $valid) { exit 1 }
} finally {
  $bitmap.Dispose()
}
