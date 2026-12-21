# How to installation `bitwarden` command

## Via Scoop

```sh
scoop search bitwarden
```

```sh
Results from local buckets...

Name                          Version   Source Binaries
----                          -------   ------ --------
bitwarden-cli                 2026.10.0 main
bitwarden-secrets-manager-cli 2.1.0     main
bitwarden                     2026.10.1 extras
```

## Installation

```sh
scoop install bitwarden
```

```bash
Installing 'bitwarden' (2026.10.1) [64bit] from 'extras' bucket
Bitwarden-Portable-2026.10.1.exe (327.1 MB) [================================================================================================================================] 100%
Checking hash of Bitwarden-Portable-2026.10.1.exe... OK.
Running pre_install script... Done.
Linking ~\scoop\apps\bitwarden\current => ~\scoop\apps\bitwarden\2026.10.1
Creating shim for 'Bitwarden'.
Making C:\Users\prawe\scoop\shims\bitwarden.exe a GUI binary.
Creating shortcut for Bitwarden (Bitwarden.exe)
Persisting bitwarden-appdata
'bitwarden' (2026.10.1) was installed successfully!
```

## Using

```bash
bitwarden
```
