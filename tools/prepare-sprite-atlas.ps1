param(
  [Parameter(Mandatory=$true)][string]$InputPath,
  [Parameter(Mandatory=$true)][string]$OutputPath,
  [int]$GridSize = 4,
  [int]$CellSize = 128,
  [int]$AnchorX = 64,
  [int]$AnchorY = 116,
  [int]$Padding = 4
)

try {
  Add-Type -AssemblyName System.Drawing.Common -ErrorAction Stop
} catch {
  # Windows PowerShell 5.1 supplies these types in System.Drawing instead.
  Add-Type -AssemblyName System.Drawing -ErrorAction Stop
}

function Get-PixelBuffer {
  param([System.Drawing.Bitmap]$Bitmap)
  $rect = [System.Drawing.Rectangle]::new(0, 0, $Bitmap.Width, $Bitmap.Height)
  $data = $Bitmap.LockBits(
    $rect,
    [System.Drawing.Imaging.ImageLockMode]::ReadOnly,
    [System.Drawing.Imaging.PixelFormat]::Format32bppArgb
  )
  try {
    $stride = [Math]::Abs($data.Stride)
    $bytes = [byte[]]::new($stride * $Bitmap.Height)
    [Runtime.InteropServices.Marshal]::Copy($data.Scan0, $bytes, 0, $bytes.Length)
    return @{ Bytes = $bytes; Stride = $stride }
  } finally {
    $Bitmap.UnlockBits($data)
  }
}

function Get-AlphaBounds {
  param(
    [byte[]]$Bytes,
    [int]$Stride,
    [int]$Left,
    [int]$Top,
    [int]$Right,
    [int]$Bottom
  )
  $minX = $Right
  $minY = $Bottom
  $maxX = -1
  $maxY = -1
  $alphaPixels = 0
  for ($y = $Top; $y -lt $Bottom; $y++) {
    $rowOffset = $y * $Stride
    for ($x = $Left; $x -lt $Right; $x++) {
      if ($Bytes[$rowOffset + $x * 4 + 3] -eq 0) { continue }
      $alphaPixels++
      if ($x -lt $minX) { $minX = $x }
      if ($x -gt $maxX) { $maxX = $x }
      if ($y -lt $minY) { $minY = $y }
      if ($y -gt $maxY) { $maxY = $y }
    }
  }
  if ($maxX -lt $minX -or $maxY -lt $minY) { return $null }
  return [pscustomobject]@{
    X = $minX
    Y = $minY
    Width = $maxX - $minX + 1
    Height = $maxY - $minY + 1
    AlphaPixels = $alphaPixels
  }
}

$loaded = [System.Drawing.Bitmap]::FromFile($InputPath)
$input = [System.Drawing.Bitmap]::new($loaded)
$loaded.Dispose()
$sourceBuffer = Get-PixelBuffer -Bitmap $input
$sourceFrames = @()
$maxWidth = 0
$maxHeight = 0

for ($index = 0; $index -lt $GridSize * $GridSize; $index++) {
  $column = $index % $GridSize
  $row = [Math]::Floor($index / $GridSize)
  $left = [Math]::Floor($column * $input.Width / $GridSize)
  $top = [Math]::Floor($row * $input.Height / $GridSize)
  $right = [Math]::Floor(($column + 1) * $input.Width / $GridSize)
  $bottom = [Math]::Floor(($row + 1) * $input.Height / $GridSize)
  $bounds = Get-AlphaBounds -Bytes $sourceBuffer.Bytes -Stride $sourceBuffer.Stride -Left $left -Top $top -Right $right -Bottom $bottom
  if ($null -eq $bounds) { throw "Frame $index is empty." }
  $sourceFrames += $bounds
  $maxWidth = [Math]::Max($maxWidth, $bounds.Width)
  $maxHeight = [Math]::Max($maxHeight, $bounds.Height)
}

$uniformScale = [Math]::Min(
  ($CellSize - $Padding * 2) / $maxWidth,
  ($AnchorY - $Padding + 1) / $maxHeight
)
$outputSize = $GridSize * $CellSize
$output = [System.Drawing.Bitmap]::new($outputSize, $outputSize, [System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
$graphics = [System.Drawing.Graphics]::FromImage($output)
$graphics.Clear([System.Drawing.Color]::Transparent)
$graphics.CompositingMode = [System.Drawing.Drawing2D.CompositingMode]::SourceCopy
$graphics.CompositingQuality = [System.Drawing.Drawing2D.CompositingQuality]::HighQuality
$graphics.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
$graphics.PixelOffsetMode = [System.Drawing.Drawing2D.PixelOffsetMode]::HighQuality
$metrics = @()

try {
  for ($index = 0; $index -lt $sourceFrames.Count; $index++) {
    $source = $sourceFrames[$index]
    $column = $index % $GridSize
    $row = [Math]::Floor($index / $GridSize)
    $width = [Math]::Max(1, [Math]::Round($source.Width * $uniformScale))
    $height = [Math]::Max(1, [Math]::Round($source.Height * $uniformScale))
    $localX = $AnchorX - [Math]::Floor($width / 2)
    $localY = $AnchorY - $height + 1
    $sourceRectangle = [System.Drawing.Rectangle]::new($source.X, $source.Y, $source.Width, $source.Height)
    $temporary = [System.Drawing.Bitmap]::new($CellSize, $CellSize, [System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
    $temporaryGraphics = [System.Drawing.Graphics]::FromImage($temporary)
    try {
      $temporaryGraphics.Clear([System.Drawing.Color]::Transparent)
      $temporaryGraphics.CompositingMode = [System.Drawing.Drawing2D.CompositingMode]::SourceCopy
      $temporaryGraphics.CompositingQuality = [System.Drawing.Drawing2D.CompositingQuality]::HighQuality
      $temporaryGraphics.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
      $temporaryGraphics.PixelOffsetMode = [System.Drawing.Drawing2D.PixelOffsetMode]::HighQuality
      $temporaryGraphics.DrawImage(
        $input,
        [System.Drawing.Rectangle]::new($localX, $localY, $width, $height),
        $sourceRectangle,
        [System.Drawing.GraphicsUnit]::Pixel
      )
    } finally {
      $temporaryGraphics.Dispose()
    }
    $temporaryBuffer = Get-PixelBuffer -Bitmap $temporary
    $actual = Get-AlphaBounds -Bytes $temporaryBuffer.Bytes -Stride $temporaryBuffer.Stride -Left 0 -Top 0 -Right $CellSize -Bottom $CellSize
    if ($null -eq $actual) { throw "Frame $index became empty during normalization." }
    $actualCenterX = [Math]::Floor(($actual.X + $actual.X + $actual.Width - 1) / 2)
    $shiftX = $AnchorX - $actualCenterX
    $shiftY = $AnchorY - ($actual.Y + $actual.Height - 1)
    $graphics.DrawImageUnscaled($temporary, $column * $CellSize + $shiftX, $row * $CellSize + $shiftY)
    $temporary.Dispose()
    $metrics += [pscustomobject]@{
      Index = $index
      Source = [pscustomobject]@{ X=$source.X; Y=$source.Y; Width=$source.Width; Height=$source.Height; AlphaPixels=$source.AlphaPixels }
      Output = [pscustomobject]@{
        MinX = $actual.X + $shiftX
        MinY = $actual.Y + $shiftY
        MaxX = $actual.X + $actual.Width - 1 + $shiftX
        MaxY = $actual.Y + $actual.Height - 1 + $shiftY
        Width = $actual.Width
        Height = $actual.Height
        SupportY = $AnchorY
      }
    }
  }
} finally {
  $graphics.Dispose()
}

$absoluteOutput = [IO.Path]::GetFullPath($OutputPath)
[IO.Directory]::CreateDirectory([IO.Path]::GetDirectoryName($absoluteOutput)) | Out-Null
$output.Save($absoluteOutput, [System.Drawing.Imaging.ImageFormat]::Png)
$output.Dispose()
$input.Dispose()

[pscustomobject]@{
  Input = [pscustomobject]@{ Width=$sourceBuffer.Stride / 4; Height=[Math]::Floor($sourceBuffer.Bytes.Length / $sourceBuffer.Stride) }
  Output = [pscustomobject]@{ Width=$outputSize; Height=$outputSize; GridSize=$GridSize; CellSize=$CellSize; AnchorX=$AnchorX; AnchorY=$AnchorY }
  UniformScale = $uniformScale
  Frames = $metrics
} | ConvertTo-Json -Depth 6
