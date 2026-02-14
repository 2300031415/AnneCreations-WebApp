$env:ANDROID_HOME = 'D:\Android\Sdk'
$env:ANDROID_AVD_HOME = 'D:\Android\avd'
$env:GRADLE_USER_HOME = 'D:\Android\.gradle'
$env:Path = "D:\Android\Sdk\platform-tools;D:\Android\Sdk\emulator;" + $env:Path
Write-Host "All paths configured for D: drive. C: drive is now free!"
Write-Host "Launching Android App..."
npx expo run:android
