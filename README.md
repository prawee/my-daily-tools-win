# Everyday Knowledge

คลังโน้ตและตัวอย่างคำสั่งสำหรับเครื่องมือที่ใช้ในงานประจำวัน

## สารบัญ

<!-- knowledge-index:start -->

### CLI และเครื่องมือบน Windows

- [Chocolatey: การติดตั้ง](src/choco/1.install.md)
- [Nano: ติดตั้งด้วย Chocolatey](src/nano/install-with-choco.md)
- [Scoop: การติดตั้ง](src/scoop/install.md) · [โน้ตทั้งหมด](src/scoop/)

### Shell และ Git

- [Bash: สคริปต์เบื้องต้น](src/bash/simple.md)
- [Git: การตั้งค่า](src/git/configure.md)

### AWS และการ Deploy

- [AWS CLI: การตั้งค่า](src/aws/configure.md)
- [AWS: Identity และ IAM](src/aws/identity-or-iam.md)
- [AWS: ดูข้อมูล EC2 instances](src/aws/describe-instances.md)
- [AWS: Session Manager](src/aws/session-manager.md)
- [AWS CDK: ติดตั้ง CLI](src/aws-cdk/install-cli.md) → [สร้างโปรเจกต์](src/aws-cdk/create-project.md) → [Bootstrap](src/aws-cdk/bootstrap.md) → [Deploy](src/aws-cdk/deploy.md)
- [AWS CDK: อัปเกรด CLI](src/aws-cdk/upgrade-cli.md) · [Destroy](src/aws-cdk/destroy.md) · [Prisma บน Lambda](src/aws-cdk/fix-prisma-on-lambda.md)
- [Serverless: CLI](src/serverless/cli.md) → [สร้างโปรเจกต์](src/serverless/create-project.md) → [อัปเดตและ Deploy](src/serverless/update-deploy.md)

### Docker

- [Build image](src/docker/build.md)
- [Buildx](src/docker/buildx.md)
- [Push image](src/docker/push.md)

### Prisma

1. [เริ่มต้น](src/prisma/1.start.md)
2. [คำสั่ง](src/prisma/2.command.md)
3. [Initialize](src/prisma/3.initialize.md)
4. [Model](src/prisma/4.model.md)
5. [Format](src/prisma/5.format.md)
6. [Push](src/prisma/6.push.md)
7. [Studio](src/prisma/7.studio.md)
8. [Seed](src/prisma/8.seed.md)

<!-- knowledge-index:end -->

## เครื่องมือดูแลเอกสาร

ใช้ Node.js 22 LTS หรือใหม่กว่า และ npm เพื่อติดตั้งเครื่องมือสำหรับ repo นี้:

```sh
npm install
```

| คำสั่ง | หน้าที่ |
| --- | --- |
| `npm run format:check` | ตรวจรูปแบบ Markdown ด้วย Prettier โดยไม่แก้ไฟล์ |
| `npm run format` | จัดรูปแบบไฟล์ Markdown ทั้ง repo |
| `npm run lint:md` | ตรวจหัวข้อ รายการ และ code block ด้วย markdownlint |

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
