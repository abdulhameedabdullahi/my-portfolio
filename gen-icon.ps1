Add-Type -AssemblyName System.Drawing

function New-IconPng {
    param([int]$Size, [string]$OutPath)

    $bmp = New-Object System.Drawing.Bitmap $Size, $Size, ([System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
    $g = [System.Drawing.Graphics]::FromImage($bmp)
    $g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::AntiAlias
    $g.TextRenderingHint = [System.Drawing.Text.TextRenderingHint]::AntiAliasGridFit
    $g.Clear([System.Drawing.Color]::Transparent)

    # rounded-rect path
    $radius = $Size * 0.22
    $d = $radius * 2
    $path = New-Object System.Drawing.Drawing2D.GraphicsPath
    $path.AddArc(0, 0, $d, $d, 180, 90)
    $path.AddArc($Size - $d, 0, $d, $d, 270, 90)
    $path.AddArc($Size - $d, $Size - $d, $d, $d, 0, 90)
    $path.AddArc(0, $Size - $d, $d, $d, 90, 90)
    $path.CloseFigure()

    # fill
    $fill = New-Object System.Drawing.SolidBrush ([System.Drawing.Color]::FromArgb(10, 10, 12))
    $g.FillPath($fill, $path)
    $fill.Dispose()

    # border
    $pen = New-Object System.Drawing.Pen ([System.Drawing.Color]::FromArgb(36, 242, 240, 234)), ([float]($Size / 64 * 1.5))
    $g.DrawPath($pen, $path)
    $pen.Dispose()

    # letter, clipped to the rounded rect
    $state = $g.Save()
    $g.SetClip($path)
    $fontSize = [int]($Size * 0.62)
    $font = New-Object System.Drawing.Font("Georgia", $fontSize, [System.Drawing.FontStyle]::Italic, [System.Drawing.GraphicsUnit]::Pixel)
    $brush = New-Object System.Drawing.SolidBrush ([System.Drawing.Color]::FromArgb(200, 240, 75))
    $sf = New-Object System.Drawing.StringFormat
    $sf.Alignment = [System.Drawing.StringAlignment]::Center
    $sf.LineAlignment = [System.Drawing.StringAlignment]::Center
    $rect = New-Object System.Drawing.RectangleF 0, ([float]($Size * 0.04)), ([float]$Size), ([float]($Size * 0.92))
    $g.DrawString("A", $font, $brush, $rect, $sf)
    $g.Restore($state)

    $font.Dispose()
    $brush.Dispose()
    $path.Dispose()
    $bmp.Save($OutPath, [System.Drawing.Imaging.ImageFormat]::Png)
    $g.Dispose()
    $bmp.Dispose()
    Write-Output "Wrote $OutPath"
}

New-IconPng -Size 512 -OutPath "C:\Users\AS\Desktop\Coding Stuff\my-latest-portfolio\app\icon.png"
New-IconPng -Size 180 -OutPath "C:\Users\AS\Desktop\Coding Stuff\my-latest-portfolio\app\apple-icon.png"
