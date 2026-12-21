# How to configure of AWS

```bash
PS C:\> aws configure
```

```text
AWS Access Key ID [None]: ****
AWS Secret Access Key [None]: ****
Default region name [None]: ap-southeast-7
Default output format [None]: json
```

## List profile

```bash
PS C:\> aws configure list-profiles
default
```

```ini
[default]
output = json
region = ap-southeast-1
```

## Create more profile

```bash
PS C:\> aws configure --profile staging
```

```text
PS C:\> aws configure --profile staging
AWS Access Key ID [None]: ****
AWS Secret Access Key [None]: ****
Default region name [None]: ap-southeast-1
Default output format [None]: json
```

## List again

```bash
PS C:\> aws configure list-profiles
default
staging
```

## Example of profile

- default
- staging
- production
