# Download and unpack the latest chriswainformatik/objects release into a chosen directory.
# When using this script you don't need to download anything else manually, just this file.
#
# Usage (PowerShell):
#   irm https://raw.githubusercontent.com/chriswainformatik/objects/main/install.ps1 | iex
#   .\install.ps1 [-Dest <folder>]
#   If Dest is omitted the script will prompt and default to <user profile>\objects
#
# Requirements:
#   Windows PowerShell 5.1 (included in Windows 10/11) or PowerShell 7+
#
# Behavior:
# - Downloads the repository's latest release ZIP (prefers attached .zip assets)
# - Renames a non-empty destination to DEST_backup_TIMESTAMP
# - Unpacks release contents into DEST
#
# Keep this file ASCII-only: Windows PowerShell 5.1 misreads UTF-8 files without a BOM.

param([string]$Dest)

# Everything runs in a child scope, so that "irm ... | iex" does not change
# settings such as $ErrorActionPreference in the user's session.
& {
    param([string]$Dest)

    $ErrorActionPreference = 'Stop'
    $ProgressPreference = 'SilentlyContinue'  # the progress bar slows downloads down a lot in 5.1

    # Windows PowerShell 5.1 may not enable TLS 1.2 by default, but GitHub requires it
    if ($PSVersionTable.PSVersion.Major -lt 6) {
        [Net.ServicePointManager]::SecurityProtocol =
            [Net.ServicePointManager]::SecurityProtocol -bor [Net.SecurityProtocolType]::Tls12
    }

    $repo = 'chriswainformatik/objects'
    $defaultDest = Join-Path $HOME 'objects'

    Write-Host "Fetching latest release info for $repo..."
    $release = Invoke-RestMethod -Uri "https://api.github.com/repos/$repo/releases/latest"

    $asset = $release.assets | Where-Object { $_.name -like '*.zip' } | Select-Object -First 1
    if ($asset) { $url = $asset.browser_download_url } else { $url = $release.zipball_url }
    if (-not $url) { throw 'Could not determine zip URL.' }

    if (-not $Dest) { $Dest = Read-Host "Unpack to [default: $defaultDest]" }
    if (-not $Dest) { $Dest = $defaultDest }
    # Remove quotes (Explorer's "Copy as path" adds them), then resolve ~ and relative paths
    $Dest = $Dest.Trim().Trim('"')
    $Dest = $ExecutionContext.SessionState.Path.GetUnresolvedProviderPathFromPSPath($Dest)
    $Dest = $Dest.TrimEnd('\', '/')
    if (Test-Path -LiteralPath $Dest -PathType Leaf) { throw "$Dest is a file, not a folder." }

    $tmp = Join-Path ([IO.Path]::GetTempPath()) ('objects-' + [Guid]::NewGuid().ToString('N'))
    New-Item -ItemType Directory -Path $tmp | Out-Null
    try {
        $zip = Join-Path $tmp 'objects.zip'
        $extractDir = Join-Path $tmp 'x'

        Write-Host "Downloading $($release.tag_name) from $url ..."
        Invoke-WebRequest -Uri $url -OutFile $zip -UseBasicParsing
        Expand-Archive -LiteralPath $zip -DestinationPath $extractDir

        # GitHub's source ZIPs contain a single top-level folder: install what is inside it
        $source = $extractDir
        $entries = @(Get-ChildItem -LiteralPath $extractDir -Force)
        if ($entries.Count -eq 0) { throw 'The downloaded ZIP is empty.' }
        if ($entries.Count -eq 1 -and $entries[0].PSIsContainer) { $source = $entries[0].FullName }

        if (@(Get-ChildItem -LiteralPath $Dest -Force -ErrorAction SilentlyContinue).Count -gt 0) {
            $backup = $Dest + '_backup_' + (Get-Date).ToUniversalTime().ToString('yyyyMMddTHHmmssZ')
            Write-Host "Destination exists and is not empty. Renaming to $backup ..."
            Move-Item -LiteralPath $Dest -Destination $backup
        }

        Write-Host "Unpacking to $Dest ..."
        [IO.Directory]::CreateDirectory($Dest) | Out-Null
        Get-ChildItem -LiteralPath $source -Force | Copy-Item -Destination $Dest -Recurse -Force
    }
    finally {
        Remove-Item -LiteralPath $tmp -Recurse -Force -ErrorAction SilentlyContinue
    }

    Write-Host "Done. Unpacked to: $Dest"
    Write-Host "To start Objects!, open this file in your browser: $(Join-Path $Dest 'index.html')"
} -Dest $Dest
