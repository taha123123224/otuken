Unicode true
ManifestDPIAware true
SetCompressor /SOLID lzma
!include "MUI2.nsh"
Name "Ötüken"
OutFile "Otuken-Kurulum.exe"
InstallDir "$LOCALAPPDATA\Programs\Otuken"
InstallDirRegKey HKCU "Software\Otuken" "Klasor"
RequestExecutionLevel user
BrandingText "Ötüken"
VIProductVersion "2.0.0.0"
VIAddVersionKey /LANG=1055 "ProductName" "Ötüken"
VIAddVersionKey /LANG=1055 "FileDescription" "Ötüken Kurulum"
VIAddVersionKey /LANG=1055 "FileVersion" "2.0.0"
VIAddVersionKey /LANG=1055 "LegalCopyright" "Taha Aydoğdu"
!define MUI_ICON "ikon.ico"
!define MUI_UNICON "ikon.ico"
!define MUI_ABORTWARNING
!define MUI_FINISHPAGE_RUN "$INSTDIR\Otuken.exe"
!define MUI_FINISHPAGE_RUN_TEXT "Ötüken'i başlat"
!insertmacro MUI_PAGE_WELCOME
!insertmacro MUI_PAGE_DIRECTORY
!insertmacro MUI_PAGE_INSTFILES
!insertmacro MUI_PAGE_FINISH
!insertmacro MUI_UNPAGE_CONFIRM
!insertmacro MUI_UNPAGE_INSTFILES
!insertmacro MUI_LANGUAGE "Turkish"
Section "Ötüken" SEC1
  nsExec::Exec 'taskkill /F /IM Otuken.exe'
  SetOutPath "$INSTDIR"
  File /r "Otuken\*.*"
  File "ikon.ico"
  WriteUninstaller "$INSTDIR\Kaldir.exe"
  CreateShortcut "$DESKTOP\Ötüken.lnk" "$INSTDIR\Otuken.exe" "" "$INSTDIR\ikon.ico"
  CreateDirectory "$SMPROGRAMS\Ötüken"
  CreateShortcut "$SMPROGRAMS\Ötüken\Ötüken.lnk" "$INSTDIR\Otuken.exe" "" "$INSTDIR\ikon.ico"
  CreateShortcut "$SMPROGRAMS\Ötüken\Ötüken (Güvenli Mod).lnk" "$INSTDIR\Otuken.exe" "--guvenli" "$INSTDIR\ikon.ico"
  CreateShortcut "$SMPROGRAMS\Ötüken\Ötüken'i Kaldır.lnk" "$INSTDIR\Kaldir.exe"
  WriteRegStr HKCU "Software\Otuken" "Klasor" "$INSTDIR"
  WriteRegStr HKCU "Software\Microsoft\Windows\CurrentVersion\Uninstall\Otuken" "DisplayName" "Ötüken"
  WriteRegStr HKCU "Software\Microsoft\Windows\CurrentVersion\Uninstall\Otuken" "DisplayIcon" "$INSTDIR\ikon.ico"
  WriteRegStr HKCU "Software\Microsoft\Windows\CurrentVersion\Uninstall\Otuken" "Publisher" "Taha Aydoğdu"
  WriteRegStr HKCU "Software\Microsoft\Windows\CurrentVersion\Uninstall\Otuken" "DisplayVersion" "2.0.0"
  WriteRegStr HKCU "Software\Microsoft\Windows\CurrentVersion\Uninstall\Otuken" "UninstallString" '"$INSTDIR\Kaldir.exe"'
  WriteRegDWORD HKCU "Software\Microsoft\Windows\CurrentVersion\Uninstall\Otuken" "NoModify" 1
  WriteRegDWORD HKCU "Software\Microsoft\Windows\CurrentVersion\Uninstall\Otuken" "NoRepair" 1
SectionEnd
Section "Uninstall"
  nsExec::Exec 'taskkill /F /IM Otuken.exe'
  Delete "$DESKTOP\Ötüken.lnk"
  RMDir /r "$SMPROGRAMS\Ötüken"
  RMDir /r "$INSTDIR"
  DeleteRegKey HKCU "Software\Microsoft\Windows\CurrentVersion\Uninstall\Otuken"
  DeleteRegKey HKCU "Software\Otuken"
SectionEnd
