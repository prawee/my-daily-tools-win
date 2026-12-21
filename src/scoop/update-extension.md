# How to update `scoop` extension

## Update one

```bash
PS C:\> scoop update bitwarden
```

## Update all

```bash
PS C:\> scoop update *
```

```bash
7zip: 24.09 -> 26.06
aws: 2.28.11 -> 2.43.3
aws-session-manager-plugin: 1.2.707.0 -> 1.2.896.0
bitwarden: 2026.10.1 -> 2026.11.0
bun: 1.2.12 -> 1.4.5
dark: 3.14 -> 3.14.1
discord: 1.0.9188-21 -> 1.0.9259-28
docker: 28.1.1 -> 29.10.1
foxit-pdf-reader: 2025.1.0 -> 2026.2.2
git: 2.49.0 -> 2.56.1.2
googlechrome: 155.0.8059.80 -> 158.0.8127.108
heidisql: 12.10 -> 12.23
innounp: 2.64.3 -> 2.72.0
mariadb: 11.7.2 -> 13.1.2
nodejs20: 20.19.1 -> 20.20.2
tableplus: 6.5.2.316 -> 27.4.1.418
uv: 0.13.5 -> 0.13.13
Updating 17 outdated apps:
Updating '7zip' (24.09 -> 26.06)
Downloading new version
7z2606-x64.msi (1.9 MB) [=====================================================================================] 100%
Checking hash of 7z2606-x64.msi... OK.
Uninstalling '7zip' (24.09)
Removing shim '7z.shim'.
Removing shim '7z.exe'.
Removing shim '7zFM.shim'.
Removing shim '7zFM.exe'.
Removing shim '7zG.shim'.
Removing shim '7zG.exe'.
Unlinking ~\scoop\apps\7zip\current
Installing '7zip' (26.06) [64bit] from 'main' bucket
Loading 7z2606-x64.msi from cache
Extracting 7z2606-x64.msi... Done.
Linking ~\scoop\apps\7zip\current => ~\scoop\apps\7zip\26.06
Creating shim for '7z'.
Creating shim for '7zG'.
Making C:\Users\prawe\scoop\shims\7zg.exe a GUI binary.
Creating shim for '7zFM'.
Making C:\Users\prawe\scoop\shims\7zfm.exe a GUI binary.
Creating shortcut for 7-Zip\7-Zip File Manager (7zFM.exe)
Creating shortcut for 7-Zip\7-Zip Help (7-zip.chm)
Persisting Codecs
Persisting Formats
Running post_install script... Done.
'7zip' (26.06) was installed successfully!
```
