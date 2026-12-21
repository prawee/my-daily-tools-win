[CmdletBinding()]
param(
    [ValidateSet('.agents', '.claude', '.opencode')]
    [string]$Tool = '.agents'
)

$ErrorActionPreference = 'Stop'
$failed = $false

function Run-Docs([string]$Name) {
    & npm.cmd run $Name
    if ($LASTEXITCODE -ne 0) { throw "npm run $Name failed (exit $LASTEXITCODE)" }
}

function Get-OutsideIndex {
    $text = [IO.File]::ReadAllText((Resolve-Path -LiteralPath 'README.md').Path)
    $start = '<!-- knowledge-index:start -->'
    $end = '<!-- knowledge-index:end -->'
    $i = $text.IndexOf($start, [StringComparison]::Ordinal)
    $j = $text.IndexOf($end, [StringComparison]::Ordinal)
    if ($i -lt 0 -or $j -le $i -or $text.LastIndexOf($start, [StringComparison]::Ordinal) -ne $i -or $text.LastIndexOf($end, [StringComparison]::Ordinal) -ne $j) {
        throw 'Expected exactly one ordered README index marker pair.'
    }
    return $text.Substring(0, $i + $start.Length) + $text.Substring($j)
}

Push-Location (Split-Path -Parent $PSScriptRoot)
try {
    try {
        $outside = Get-OutsideIndex
        $firstHash = $null
        foreach ($round in 1, 2) {
            Run-Docs 'docs:index'
            if (-not [string]::Equals($outside, (Get-OutsideIndex), [StringComparison]::Ordinal)) {
                throw "README changed outside index on run $round"
            }
            $hash = (Get-FileHash -LiteralPath 'README.md' -Algorithm SHA256).Hash
            if ($round -eq 2 -and $hash -ne $firstHash) { throw 'Second run changed README.' }
            $firstHash = $hash
        }
        Run-Docs 'docs:index:check'
        Run-Docs 'docs:links'
        Write-Host 'PASS #3: Index and links verified; repeatability and marker checks passed.'
    } catch {
        $failed = $true
        Write-Host "FAIL #3: $($_.Exception.Message)"
    }

    try {
        $source = 'skills/knowledge-maintenance/SKILL.md'
        $dir = "$Tool/skills/knowledge-maintenance"
        $target = "$dir/SKILL.md"
        $expected = (Get-FileHash -LiteralPath $source -Algorithm SHA256).Hash
        if (-not (Test-Path -LiteralPath $target)) {
            New-Item -ItemType Directory -Force -Path $dir | Out-Null
            [IO.File]::Copy((Resolve-Path $source).Path, (Join-Path $PWD.Path $target), $false)
        }
        if ((Get-FileHash -LiteralPath $target -Algorithm SHA256).Hash -ne $expected) {
            throw "Existing $target differs from source. Not overwritten."
        }
        Write-Host "PASS: Skill file verified at $target"
        Write-Host 'PENDING #6: Reload your AI tool and confirm it can invoke knowledge-maintenance.'
    } catch {
        $failed = $true
        Write-Host "FAIL #6: $($_.Exception.Message)"
    }
} finally {
    Pop-Location
}
if ($failed) { exit 1 }
exit 0
