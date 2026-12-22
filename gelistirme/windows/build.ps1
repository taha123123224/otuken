$ErrorActionPreference='Stop'
$root=Resolve-Path "$PSScriptRoot\..\.."
$stage=Join-Path $env:TEMP ("OtukenBuild-"+[guid]::NewGuid())
New-Item -ItemType Directory -Path $stage | Out-Null
$zip=Join-Path $stage 'sdk.zip'
if ($args.Count) {Copy-Item -LiteralPath $args[0] -Destination $zip}
else {Invoke-WebRequest -UseBasicParsing 'https://api.nuget.org/v3-flatcontainer/microsoft.web.webview2/1.0.2903.40/microsoft.web.webview2.1.0.2903.40.nupkg' -OutFile $zip}
if((Get-FileHash $zip).Hash -ne 'ef128016dd1e51c59178c827ed5b8aa3322c57afa8675d930f8109505542ad74'){throw 'SDK verification'}
Expand-Archive $zip -DestinationPath $stage
New-Item -ItemType Directory -Path "$root\indir" -Force | Out-Null
Push-Location $stage
try {
 $cc="$env:windir\Microsoft.NET\Framework64\v4.0.30319\csc.exe"
 $icon="/win32icon:$root\gelistirme\masaustu\ikon.ico"
 Copy-Item lib\net462\Microsoft.Web.WebView2.Core.dll,lib\net462\Microsoft.Web.WebView2.WinForms.dll,runtimes\win-x64\native\WebView2Loader.dll .
 & $cc /nologo /platform:x64 /target:winexe $icon /out:Otuken.exe /reference:Microsoft.Web.WebView2.Core.dll,Microsoft.Web.WebView2.WinForms.dll "$PSScriptRoot\Game.cs"
 if($LASTEXITCODE){throw 'Game'}
 & $cc /nologo /platform:x64 /target:winexe $icon "/out:$root\indir\Otuken-Kurulum.exe" /resource:Otuken.exe /resource:Microsoft.Web.WebView2.Core.dll /resource:Microsoft.Web.WebView2.WinForms.dll /resource:WebView2Loader.dll /resource:LICENSE.txt "/resource:$root\gelistirme\masaustu\ikon.png,ikon.png" "$PSScriptRoot\Setup.cs"
 if($LASTEXITCODE){throw 'Installer'}
} finally {Pop-Location}
