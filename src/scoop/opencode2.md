# How to installation `OpenCode2`

## Finding

```bash
PS C:\> scoop search opencode
```

```bash
Results from local buckets...

Name              Version          Source   Binaries
----              -------          ------   --------
opencode          2.5.1            main
opencode-desktop  2.5.1            extras
opencode1-desktop 1.19.6           versions
opencode1         1.19.6           versions
opencode2-beta    0.0.0-beta-19507 versions
opencode2-desktop 2.5.1            versions
opencode2-dev     0.0.0-dev-1428   versions
opencode2         2.5.1            versions
```

## Installation

```bash
PS C:\> scoop install opencode
```

```bash
Installing 'opencode' (2.5.1) [64bit] from 'main' bucket
cli-windows-x64-2.5.1.tgz (129.5 MB) [===================================================================================================] 100%
Checking hash of cli-windows-x64-2.5.1.tgz... OK.
Extracting cli-windows-x64-2.5.1.tgz... Done.
Linking ~\scoop\apps\opencode\current => ~\scoop\apps\opencode\2.5.1
Creating shim for 'opencode'.
Creating shim for 'opencode2'.
'opencode' (2.5.1) was installed successfully!
Notes
-----
For OpenCode v1, please install 'versions/opencode1'
The v2 configuration is incompatible with v1.
See https://opencode.ai/docs/migrate-v1/ for migration steps.
-----
```

## Version

```bash
PS C:\> opencode -v
```

```bash
opencode v2.5.1
```
