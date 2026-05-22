$ErrorActionPreference = 'Stop'
[Console]::OutputEncoding = [System.Text.Encoding]::UTF8
$root = "C:\Users\user\7\mocco\site\public\maps"

$districts = Get-Content (Join-Path $root 'districts.json') -Raw -Encoding UTF8 | ConvertFrom-Json

$features = @()
$minLon = [double]::MaxValue; $maxLon = [double]::MinValue
$minLat = [double]::MaxValue; $maxLat = [double]::MinValue

foreach ($d in $districts) {
    $path = Join-Path $root ("raw_" + $d.osm + ".geojson")
    $g = Get-Content $path -Raw -Encoding UTF8 | ConvertFrom-Json
    if ($g.type -eq 'Polygon') {
        $polys = ,@($g.coordinates)
    } else {
        $polys = $g.coordinates
    }
    $polyList = @()
    foreach ($poly in $polys) {
        $ringList = @()
        foreach ($ring in $poly) {
            $coords = @()
            foreach ($pt in $ring) {
                $lon = [double]$pt[0]; $lat = [double]$pt[1]
                if ($lon -lt $minLon) { $minLon = $lon }
                if ($lon -gt $maxLon) { $maxLon = $lon }
                if ($lat -lt $minLat) { $minLat = $lat }
                if ($lat -gt $maxLat) { $maxLat = $lat }
                $coords += ,@($lon,$lat)
            }
            $ringList += ,$coords
        }
        $polyList += ,$ringList
    }
    $features += @{ meta=$d; polys=$polyList }
}

$W = 1000.0; $H = 800.0; $pad = 20.0
$midLat = ($minLat + $maxLat) / 2.0
$cosLat = [Math]::Cos($midLat * [Math]::PI / 180.0)
$lonSpanProj = ($maxLon - $minLon) * $cosLat
$latSpan = $maxLat - $minLat
$scale = [Math]::Min(($W - 2*$pad) / $lonSpanProj, ($H - 2*$pad) / $latSpan)
$drawW = $lonSpanProj * $scale
$drawH = $latSpan * $scale
$offX = ($W - $drawW) / 2.0
$offY = ($H - $drawH) / 2.0

function Project($lon, $lat) {
    $x = $script:offX + ($lon - $script:minLon) * $script:cosLat * $script:scale
    $y = $script:offY + ($script:maxLat - $lat) * $script:scale
    return ,@([Math]::Round($x,1), [Math]::Round($y,1))
}

function PerpDist($pt, $a, $b) {
    $dx = $b[0]-$a[0]; $dy = $b[1]-$a[1]
    if ($dx -eq 0 -and $dy -eq 0) {
        $ex = $pt[0]-$a[0]; $ey = $pt[1]-$a[1]
        return [Math]::Sqrt($ex*$ex+$ey*$ey)
    }
    $num = [Math]::Abs($dy*$pt[0] - $dx*$pt[1] + $b[0]*$a[1] - $b[1]*$a[0])
    $den = [Math]::Sqrt($dx*$dx+$dy*$dy)
    return $num/$den
}

function DouglasPeucker([object[]]$pts, [double]$eps) {
    [int]$n = $pts.Length
    if ($n -lt 3) { return ,$pts }
    $stack = New-Object System.Collections.Stack
    $keep = New-Object 'bool[]' $n
    $keep[0] = $true; $keep[$n-1] = $true
    $stack.Push(@(0, ($n-1)))
    while ($stack.Count -gt 0) {
        $r = $stack.Pop()
        [int]$s = $r[0]; [int]$e = $r[1]
        $maxD = 0.0; $maxI = -1
        for ($i = $s+1; $i -lt $e; $i++) {
            $d = PerpDist $pts[$i] $pts[$s] $pts[$e]
            if ($d -gt $maxD) { $maxD = $d; $maxI = $i }
        }
        if ($maxD -gt $eps -and $maxI -ge 0) {
            $keep[$maxI] = $true
            $stack.Push(@($s, $maxI))
            $stack.Push(@($maxI, $e))
        }
    }
    $out = New-Object System.Collections.ArrayList
    for ($i = 0; $i -lt $n; $i++) {
        if ($keep[$i]) { [void]$out.Add($pts[$i]) }
    }
    return ,$out.ToArray()
}

$nl = "`r`n"
$sb = New-Object System.Text.StringBuilder
[void]$sb.Append('<?xml version="1.0" encoding="UTF-8"?>'); [void]$sb.Append($nl)
[void]$sb.Append('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 800" width="1000" height="800" role="img" aria-label="Kharkiv districts map">'); [void]$sb.Append($nl)
[void]$sb.Append('  <title>Kharkiv 9 districts</title>'); [void]$sb.Append($nl)
[void]$sb.Append('  <desc>OpenStreetMap-derived boundaries of the 9 administrative districts of Kharkiv with MOCCO workshop marker.</desc>'); [void]$sb.Append($nl)
[void]$sb.Append('  <g id="districts" fill="#e6e6e6" stroke="#555" stroke-width="0.8" stroke-linejoin="round">'); [void]$sb.Append($nl)

$totalPts = 0
$eps = 0.6
$bboxes = New-Object System.Collections.Specialized.OrderedDictionary

foreach ($f in $features) {
    $m = $f.meta
    $pathD = ""
    $xs = @(); $ys = @()
    foreach ($poly in $f.polys) {
        foreach ($ring in $poly) {
            $proj = @()
            foreach ($pt in $ring) {
                $p = Project $pt[0] $pt[1]
                $proj += ,$p
            }
            $simp = DouglasPeucker $proj $eps
            [int]$sc = $simp.Length
            if ($sc -lt 3) { continue }
            $totalPts += $sc
            $seg = New-Object System.Text.StringBuilder
            for ($i = 0; $i -lt $sc; $i++) {
                $pt = $simp[$i]
                $xs += $pt[0]; $ys += $pt[1]
                if ($i -eq 0) { [void]$seg.Append('M' + $pt[0] + ' ' + $pt[1]) }
                else { [void]$seg.Append(' L' + $pt[0] + ' ' + $pt[1]) }
            }
            [void]$seg.Append(' Z')
            if ($pathD.Length -gt 0) { $pathD += ' ' }
            $pathD += $seg.ToString()
        }
    }
    $bx = ($xs | Measure-Object -Minimum).Minimum
    $by = ($ys | Measure-Object -Minimum).Minimum
    $bw = ($xs | Measure-Object -Maximum).Maximum - $bx
    $bh = ($ys | Measure-Object -Maximum).Maximum - $by
    $bboxes[$m.slug] = ([Math]::Round($bx,1).ToString() + ',' + [Math]::Round($by,1).ToString() + ',' + [Math]::Round($bw,1).ToString() + ',' + [Math]::Round($bh,1).ToString())
    $pulseAttr = ''
    if ($m.pulse) { $pulseAttr = ' data-pulse="' + $m.pulse + '"' }
    $line = '    <path id="' + $m.slug + '" data-region="' + $m.slug + '" data-name-ua="' + $m.ua + '" data-name-en="' + $m.en + '"' + $pulseAttr + ' d="' + $pathD + '"><title>' + $m.ua + '</title></path>'
    [void]$sb.Append($line); [void]$sb.Append($nl)
}

[void]$sb.Append('  </g>'); [void]$sb.Append($nl)

$cex = Project 36.231 49.997
$cx = $cex[0]; $cy = $cex[1]
[void]$sb.Append('  <g id="workshop">'); [void]$sb.Append($nl)
[void]$sb.Append('    <circle id="cex" cx="' + $cx + '" cy="' + $cy + '" r="12" fill="#ff3344" stroke="#fff" stroke-width="2" data-pulse="cex"><title>MOCCO cex</title></circle>'); [void]$sb.Append($nl)
[void]$sb.Append('  </g>'); [void]$sb.Append($nl)
[void]$sb.Append('</svg>'); [void]$sb.Append($nl)

$svgPath = Join-Path $root 'kharkiv.svg'
$utf8 = New-Object System.Text.UTF8Encoding($false)
[System.IO.File]::WriteAllText($svgPath, $sb.ToString(), $utf8)

Write-Output ('SVG bytes: ' + (Get-Item $svgPath).Length)
Write-Output ('Total points: ' + $totalPts)
Write-Output ('Cex SVG: ' + $cx + ',' + $cy)
Write-Output ('Lon range: ' + $minLon + ' .. ' + $maxLon)
Write-Output ('Lat range: ' + $minLat + ' .. ' + $maxLat)
foreach ($k in $bboxes.Keys) { Write-Output ('bbox[' + $k + ']=' + $bboxes[$k]) }
