# How to install `Claude CLI`

## Checking
```bash
claude --version
```
```bash
claude : The term 'claude' is not recognized as the name of a cmdlet, function, script file, or operable program.
Check the spelling of the name, or if a path was included, verify that the path is correct and try again.
At line:1 char:1
+ claude --version
+ ~~~~~~
    + CategoryInfo          : ObjectNotFound: (claude:String) [], CommandNotFoundException
    + FullyQualifiedErrorId : CommandNotFoundException
```

## Installation
```bash
irm https://claude.ai/install.ps1 | iex
```
```bash
Setting up Claude Code...

✔ Claude Code successfully installed!

  Version: 2.1.353

  Location: C:\Users\prawe\.local\bin\claude.exe


  Next: Run claude to get started

⚠ Setup notes:
  ● Native installation exists but C:\Users\prawe\.local\bin is not in your PATH. Add it by opening: System
    Properties → Environment Variables → Edit User PATH → New → Add the path above. Then restart your terminal.


✅ Installation complete!
```

## Set Environment
```bash

```
