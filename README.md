# Everyday Knowledge

คลังโน้ตและตัวอย่างคำสั่งสำหรับเครื่องมือที่ใช้ในงานประจำวัน

## สารบัญ

<!-- knowledge-index:start -->

### aws

- [How to configure of AWS](src/aws/configure.md)
- [How to describe instances](src/aws/describe-instances.md)
- [How to checking was i am](src/aws/identity-or-iam.md)
- [How to using `Session Manager` of AWS](src/aws/session-manager.md)

### aws-cdk

- [First step with `AWS CDK`](src/aws-cdk/bootstrap.md)
- [How to create project with `AWS-CDK`](src/aws-cdk/create-project.md)
- [How to deploy project with `CDK` to AWS](src/aws-cdk/deploy.md)
- [How to destroy project with `CDK` from AWS](src/aws-cdk/destroy.md)
- [How to fix `Prisma` on Lambda stack](src/aws-cdk/fix-prisma-on-lambda.md)
- [Install `AWS CDK` with scoop](src/aws-cdk/install-cli.md)
- [How to upgrade `CDK` cli](src/aws-cdk/upgrade-cli.md)

### bash

- [How to write bash script](src/bash/simple.md)

### choco

- [How to install Choco](src/choco/1.install.md)

### docker

- [How to build docker on windows](src/docker/build.md)
- [How to build docker on windows with `cli-plugins`](src/docker/buildx.md)
- [How to push image to docker hub](src/docker/push.md)

### git

- [How to configure git in first time](src/git/configure.md)

### nano

- [How to install `nano` with Choco](src/nano/install-with-choco.md)

### prisma

- [How to using `Prisma` on your project](src/prisma/1.start.md)
- [How to command of `Prisma`](src/prisma/2.command.md)
- [How to initialize with `Prisma`](src/prisma/3.initialize.md)
- [How to create model or schema with `Prisma`](src/prisma/4.model.md)
- [How to management format for `Schema` with `Prisma`](src/prisma/5.format.md)
- [How to push schema or model to store on your database](src/prisma/6.push.md)
- [How to look up your database](src/prisma/7.studio.md)
- [How to seed data with `Prisma`](src/prisma/8.seed.md)

### scoop

- [How to install `Antigravity IDE`](src/scoop/antigravity-ide.md)
- [How to install `AWS` cli](src/scoop/aws-cli.md)
- [How to installation `bitwarden` command](src/scoop/bitwarden.md)
- [How to add `Bucket` with scoop](src/scoop/bucket.md)
- [Install `Bun` cli](src/scoop/bun.md)
- [How to install `Google Chrome` with scoop](src/scoop/chrome.md)
- [How to `Cleanup` old version](src/scoop/cleanup.md)
- [How to install `DBeaver` with scoop](src/scoop/dbeaver.md)
- [How to install `Discord` with scoop](src/scoop/discord.md)
- [How to install Docker binaries with Scoop](src/scoop/docker.md)
- [How to install `Foxit-pdf-reader` with scoop](src/scoop/foxit-pdf-reader.md)
- [How to install `Git` with scoop](src/scoop/git.md)
- [Install `HeidiSQL` with scoop](src/scoop/heidi-sql.md)
- [How to install scoop cli for windows (like brew)](src/scoop/install.md)
- [How to installation `lsd` command](src/scoop/lsd.md)
- [How to install `MariaDB` with scoop](src/scoop/mariadb.md)
- [How to install `Microsoft Teams` with scoop](src/scoop/microsoft-teams.md)
- [How to install `Nano` command](src/scoop/nano.md)
- [How to install Node.js with scoop](src/scoop/node.md)
- [How to install `Oh My Posh` with scoop](src/scoop/oh-my-posh.md)
- [How to install `OpenCode` with X64](src/scoop/opencode.md)
- [How to installation `OpenCode2`](src/scoop/opencode2.md)
- [How to install `Postman` with scoop](src/scoop/postman.md)
- [How to install `Serverless` with scoop](src/scoop/serverless.md)
- [How to install `Steam` with scoop](src/scoop/steam.md)
- [How to install `Table Plus` with scoop](src/scoop/tableplus.md)
- [How to uninstall `Scoop` CLI](src/scoop/uninstall-scoop.md)
- [How to update `scoop` version](src/scoop/update-cli.md)
- [How to update `scoop` extension](src/scoop/update-extension.md)
- [How to install `UV` with X64](src/scoop/uv.md)
- [List extension for install on `VSCode`](src/scoop/vscode-extension.md)
- [Install `VSCode` with scoop](src/scoop/vscode.md)
- [How to install `Windsurf` with scoop](src/scoop/windsurf.md)
- [How to install `Yarn` with scoop](src/scoop/yarn.md)

### serverless

- [Serverless command line](src/serverless/cli.md)
- [How to create first project with `Serverless`](src/serverless/create-project.md)
- [How to configure node version and re-deploy](src/serverless/update-deploy.md)

<!-- knowledge-index:end -->

## เครื่องมือดูแลเอกสาร

ใช้ Node.js 22 LTS หรือใหม่กว่า และ npm เพื่อติดตั้งเครื่องมือสำหรับ repo นี้:

```sh
npm install
```

| คำสั่ง                   | หน้าที่                                            |
| ---------------------- | ----------------------------------------------- |
| `npm run format:check` | ตรวจรูปแบบ Markdown ด้วย Prettier โดยไม่แก้ไฟล์      |
| `npm run format`       | จัดรูปแบบไฟล์ Markdown ทั้ง repo                     |
| `npm run lint:md`      | ตรวจหัวข้อ รายการ และ code block ด้วย markdownlint |

เอกสารเดิมยังไม่ได้จัดรูปแบบทั้ง repo การตรวจครั้งแรกจึงอาจพบรายการที่ต้องแก้
Prettier ใช้จัดรูปแบบ ส่วน markdownlint ตรวจโครงสร้าง จึงอาจต้องแก้บางรายการด้วยตนเอง

### การย้ายโครงสร้างและ workflow

โครงสร้างเป้าหมายคือ `src/<หมวด>/` สำหรับความรู้, `scripts/` สำหรับ automation,
`openspec/` สำหรับข้อกำหนดและ change และ `skills/` สำหรับคู่มือกลางของ agent
โดยยังไม่ผูกกับระบบค้นหา skill ของ AI tool ใด

รันตามลำดับจาก root ของ repo (แนะนำให้ working tree สะอาดก่อนย้าย):

```sh
npm run docs:migrate
npm run docs:migrate -- --apply
npm run docs:links
npm run docs:index
npm run docs:index:check
npm run check
```

- `docs:migrate` แสดงแผนเท่านั้น; `--apply` ย้ายทั้งหมวดและแก้ลิงก์ใน README โดยไม่แก้เนื้อหาโน้ต
- `docs:index` ต้องรันหลังย้ายเข้า `src/` แล้ว และเขียนเฉพาะระหว่าง marker ในสารบัญ โดยเรียงตามหมวดและชื่อไฟล์
- `docs:links` ตรวจไฟล์ปลายทางของลิงก์ relative แบบ Markdown ทั่ว repo โดยไม่เรียกเครือข่าย ไม่ตรวจ anchor, HTML หรือ syntax ซับซ้อน
- `check` หยุดเมื่อขั้นตอนแรกไม่ผ่าน; หาก format/lint เดิมยังไม่ผ่าน ให้รันการตรวจลิงก์และสารบัญแยกด้วย
- อ่าน workflow ที่ [skills/knowledge-maintenance/SKILL.md](skills/knowledge-maintenance/SKILL.md)
- อ่านแผนงานที่ [openspec/changes/restructure-knowledge/tasks.md](openspec/changes/restructure-knowledge/tasks.md)

ห้ามใช้การตรวจเอกสารเป็นเหตุให้รันคำสั่งตัวอย่างในโน้ต เช่น deploy, destroy หรือติดตั้งโปรแกรม

### แนวทางเขียนโน้ต

- เริ่มด้วยชื่อเรื่องระดับ `#` และใช้ `##` สำหรับหัวข้อหลัก
- เรียงเนื้อหาเป็น: จุดประสงค์ → สิ่งที่ต้องมี → คำสั่ง → ผลลัพธ์
- แยกคำสั่งที่คัดลอกไปรันได้ออกจาก terminal prompt และ output
- ระบุภาษาของ code block ให้ตรง เช่น `powershell`, `bash` หรือ `text` สำหรับ output
- ใช้ `<details>` และ `<summary>` พับ log ที่ยาว เพื่อให้เห็นคำสั่งหลักก่อน
- เพิ่มลิงก์ในสารบัญเมื่อเพิ่มหมวดหรือโน้ตสำคัญ
