# Everyday Knowledge

คลังโน้ตและตัวอย่างคำสั่งสำหรับเครื่องมือที่ใช้ในงานประจำวัน

## สารบัญ

### CLI และเครื่องมือบน Windows

- [Chocolatey: การติดตั้ง](choco/1.install.md)
- [Nano: ติดตั้งด้วย Chocolatey](nano/install-with-choco.md)
- [Scoop: การติดตั้ง](scoop/install.md) · [โน้ตทั้งหมด](scoop/)

### Shell และ Git

- [Bash: สคริปต์เบื้องต้น](bash/simple.md)
- [Git: การตั้งค่า](git/configure.md)

### AWS และการ Deploy

- [AWS CLI: การตั้งค่า](aws/configure.md)
- [AWS: Identity และ IAM](aws/identity-or-iam.md)
- [AWS: ดูข้อมูล EC2 instances](aws/describe-instances.md)
- [AWS: Session Manager](aws/session-manager.md)
- [AWS CDK: ติดตั้ง CLI](aws-cdk/install-cli.md) → [สร้างโปรเจกต์](aws-cdk/create-project.md) → [Bootstrap](aws-cdk/bootstrap.md) → [Deploy](aws-cdk/deploy.md)
- [AWS CDK: อัปเกรด CLI](aws-cdk/upgrade-cli.md) · [Destroy](aws-cdk/destroy.md) · [Prisma บน Lambda](aws-cdk/fix-prisma-on-lambda.md)
- [Serverless: CLI](serverless/cli.md) → [สร้างโปรเจกต์](serverless/create-project.md) → [อัปเดตและ Deploy](serverless/update-deploy.md)

### Docker

- [Build image](docker/build.md)
- [Buildx](docker/buildx.md)
- [Push image](docker/push.md)

### Prisma

1. [เริ่มต้น](prisma/1.start.md)
2. [คำสั่ง](prisma/2.command.md)
3. [Initialize](prisma/3.initialize.md)
4. [Model](prisma/4.model.md)
5. [Format](prisma/5.format.md)
6. [Push](prisma/6.push.md)
7. [Studio](prisma/7.studio.md)
8. [Seed](prisma/8.seed.md)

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

### แนวทางเขียนโน้ต

- เริ่มด้วยชื่อเรื่องระดับ `#` และใช้ `##` สำหรับหัวข้อหลัก
- เรียงเนื้อหาเป็น: จุดประสงค์ → สิ่งที่ต้องมี → คำสั่ง → ผลลัพธ์
- แยกคำสั่งที่คัดลอกไปรันได้ออกจาก terminal prompt และ output
- ระบุภาษาของ code block ให้ตรง เช่น `powershell`, `bash` หรือ `text` สำหรับ output
- ใช้ `<details>` และ `<summary>` พับ log ที่ยาว เพื่อให้เห็นคำสั่งหลักก่อน
- เพิ่มลิงก์ในสารบัญเมื่อเพิ่มหมวดหรือโน้ตสำคัญ
