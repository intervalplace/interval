# Run your own Interval node, on Windows.
#
#   irm https://interval.place/node.ps1 | iex
#
# It puts everything in one folder, interval-node in your own user folder, and
# nothing anywhere else:
#
#   node\    the program that runs it (Node.js), from nodejs.org
#   app\     Interval itself, from github.com/intervalplace/interval
#   data\    your node's own copy of the world. Kept when the rest is replaced
#
# It needs no administrator and changes no setting. Delete the folder and it is
# gone. Run it again and it fetches whatever is newer, then starts.

function Start-IntervalNode {
  $ErrorActionPreference = 'Stop'
  $ProgressPreference = 'SilentlyContinue'   # the progress bar makes a download many times slower
  [Net.ServicePointManager]::SecurityProtocol = [Net.ServicePointManager]::SecurityProtocol -bor [Net.SecurityProtocolType]::Tls12

  $version = 'v22.24.0'
  $repo = 'intervalplace/interval'
  $dir = if ($env:INTERVAL_NODE_DIR) { $env:INTERVAL_NODE_DIR } else { Join-Path $HOME 'interval-node' }

  function Say ($text) { Write-Host ''; Write-Host "  $text" }
  function Fresh ($path) { if (Test-Path $path) { Remove-Item $path -Recurse -Force } }
  function Held ($path) { if (Test-Path $path) { (Get-Content $path -Raw).Trim() } else { '' } }

  New-Item -ItemType Directory -Force (Join-Path $dir 'data') | Out-Null
  $back = Get-Location
  $oldPath = $env:PATH
  try {
    Set-Location $dir

    # ---- Node.js ----
    if ((Held 'node\version') -ne $version) {
      $arm = $env:PROCESSOR_ARCHITECTURE -eq 'ARM64' -or $env:PROCESSOR_ARCHITEW6432 -eq 'ARM64'
      if ($arm) { $build = 'win-arm64'; $want = '05f458a6f16a9f035b1ee8e007416892b081fc3e3ce89f8f60feba99a8efae61' }
      else { $build = 'win-x64'; $want = '4263b6f719b291ceec663d4416100e745429f3981e76eb97d362409e635e3366' }
      Say 'Fetching Node.js, the program that runs it...'
      Fresh 'node.new'; Fresh 'node.zip'
      Invoke-WebRequest -UseBasicParsing "https://nodejs.org/dist/$version/node-$version-$build.zip" -OutFile 'node.zip'
      if ((Get-FileHash 'node.zip' -Algorithm SHA256).Hash -ne $want) {
        Fresh 'node.zip'
        throw 'The Node.js download did not arrive whole. Run the line again.'
      }
      Expand-Archive 'node.zip' 'node.new'
      Fresh 'node'
      Move-Item "node.new\node-$version-$build" 'node'
      Set-Content 'node\version' $version
      Fresh 'node.new'; Fresh 'node.zip'
    }
    $env:PATH = (Join-Path $dir 'node') + ';' + $env:PATH

    # ---- Interval ----
    $have = Held 'app\version'
    $newest = ''
    try {
      $newest = [string](Invoke-RestMethod -TimeoutSec 20 "https://api.github.com/repos/$repo/commits/main" -Headers @{ 'User-Agent' = 'interval-node' }).sha
    } catch { }
    if (-not $have -or ($newest -and $newest -ne $have)) {
      if ($have) { Say 'There is a newer Interval. Fetching it...' }
      else { Say 'Fetching Interval. It is about 125 MB, most of it music...' }
      try {
        $which = if ($newest) { $newest } else { 'main' }
        Fresh 'app.new'; Fresh 'app.zip'
        Invoke-WebRequest -UseBasicParsing "https://codeload.github.com/$repo/zip/$which" -OutFile 'app.zip'
        Expand-Archive 'app.zip' 'app.new'
        $made = (Get-ChildItem 'app.new' -Directory | Select-Object -First 1).FullName
        Say 'Putting it together...'
        Push-Location $made
        try {
          # through cmd, so that a warning npm prints is not taken for a failure
          cmd /c 'npm.cmd ci --no-update-notifier --omit=dev --no-audit --no-fund --loglevel=error 2>&1' | Out-Host
          if ($LASTEXITCODE -ne 0) { throw 'npm stopped' }
        } finally { Pop-Location }
        Set-Content (Join-Path $made 'version') $which
        # swapped in whole, so a download that stops half way leaves the old one
        # and moved aside first, because one still running cannot be half deleted
        Fresh 'app.old'
        if (Test-Path 'app') { Move-Item 'app' 'app.old' }
        Move-Item $made 'app'
        try { Fresh 'app.old' } catch { }
      } catch {
        if (-not (Test-Path 'app\version')) { throw "Interval could not be fetched. Is this machine online? Run the line again in a while. ($_)" }
        Say 'It could not be fetched, so this starts the one you have.'
      }
      Fresh 'app.new'; Fresh 'app.zip'
    }

    # a copy to start it with, for the day the website is not there
    if (Test-Path 'app\site\node.ps1') {
      Copy-Item 'app\site\node.ps1' 'start.ps1' -Force
      Set-Content 'start.cmd' '@powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0start.ps1"'
    }
    Say 'Starting. The game opens in your browser.'
    Say "Next time, run the same line again, or open $dir\start.cmd"
    Set-Location 'data'
    & (Join-Path $dir 'node\node.exe') '--disable-warning=ExperimentalWarning' '..\app\door.mjs' '--open'
  } catch {
    Write-Host ''; Write-Host "  $($_.Exception.Message)"; Write-Host ''
  } finally {
    $env:PATH = $oldPath
    Set-Location $back
  }
}

Start-IntervalNode
