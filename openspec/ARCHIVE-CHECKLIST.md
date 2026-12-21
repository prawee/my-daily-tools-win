# Checklist ก่อนและหลัง Archive สำหรับ everyday-knowledge

ใช้กับ `restructure-knowledge` และ `add-knowledge-workflow` เท่านั้น รัน PowerShell จาก root ของโปรเจกต์ ใช้ `.cmd` โดยไม่ต้องเปลี่ยน Execution Policy

ผู้ตรวจ: ______ วันที่: ______ Branch: ______ Commit ก่อน Archive: ______

ติ๊กเมื่อมีหลักฐานเท่านั้น บันทึก Exit Code จาก `$LASTEXITCODE` ทันทีหลังแต่ละคำสั่ง CLI หากไม่ใช่ 0 หรือผลไม่ตรงเกณฑ์ ให้หยุดและตรวจสอบก่อนดำเนินการต่อ ห้ามใช้ผลรอบเก่าแทนการตรวจหลังแก้ไฟล์

## 1. ตรวจขอบเขตและเตรียมจุดกู้คืน

- [ ] ตรวจ `git status --short` รวมไฟล์ใหม่ที่ยังไม่ติดตาม แยกงานอื่นออกจากงานที่จะ Archive
- [ ] ตรวจ `git diff --stat HEAD`, `git diff --cached` และ `git diff --check HEAD` ไม่มีการลบหรือแก้เนื้อหาโดยไม่ตั้งใจ
- [ ] ตรวจ `git diff HEAD -- .agents .claude .opencode` รวมถึงไฟล์ใหม่ในโฟลเดอร์เหล่านี้ การเพิ่ม ignore ไม่ย้อนการจัดรูปแบบเดิม
- [ ] ตรวจ `.prettierignore` และ `.markdownlint-cli2.jsonc` ว่ายกเว้นเฉพาะชุดไฟล์ OpenSpec ที่สร้างอัตโนมัติตามที่ตกลง ไม่ตัดโน้ตหรือ Skill ที่ดูแลเอง
- [ ] ยืนยันว่ามีจุดกู้คืนงาน รวมถึงไฟล์ที่ยังไม่ commit ก่อนรันคำสั่งที่เขียนไฟล์
- [ ] ตรวจ `openspec.cmd --version` และ `openspec.cmd archive --help` ว่ารองรับ `--skip-specs` (เวอร์ชันที่ใช้ก่อนหน้า 1.15.0)
- [ ] ตรวจ `openspec.cmd list` และรายชื่อใน `openspec/changes/archive/` บันทึกสถานะเดิม ตรวจว่าไม่มีปลายทางซ้ำ

## 2. ตรวจการย้ายและ Workflow

- [ ] ยืนยันว่าทั้ง 10 หมวดอยู่ใต้ `src/` และไม่อยู่ที่ root ใช้ `npm.cmd run docs:migrate` แบบไม่ใส่ `--apply` ต้องรายงานว่าย้ายแล้วและไม่เปลี่ยนไฟล์
- [ ] ตรวจ `git diff --find-renames <before> <migration> --` โดยแทนค่าด้วย commit ก่อนและหลังย้ายจริง แยกการแก้เนื้อหาและ format/lint ออกจากการย้าย ถ้าไม่มี commit แยก ให้เทียบกับต้นฉบับและบันทึกข้อแตกต่าง ห้ามสรุปว่าเนื้อหาไม่เปลี่ยนจากผล Fixture เพียงอย่างเดียว
- [ ] ยืนยัน Skill ต้นฉบับ `skills/knowledge-maintenance/SKILL.md` ตรงกับสำเนา `.agents/skills/knowledge-maintenance/SKILL.md` ด้วย `Get-FileHash` และมีหลักฐานโหลด Skill สำเร็จ
- [ ] ตรวจ README จริงสองรอบด้วยชุดคำสั่งด้านล่าง SHA256 ทั้งสามค่าต้องเท่ากัน จึงยืนยันว่าเนื้อหานอก marker ไม่เปลี่ยนด้วย หากต่างให้ตรวจ `git diff -- README.md` แยกส่วนที่ตั้งใจแก้ แล้วทดสอบใหม่

```powershell
$before = (Get-FileHash README.md).Hash
npm.cmd run docs:index
if ($LASTEXITCODE -ne 0) { throw 'Index run 1 failed' }
$first = (Get-FileHash README.md).Hash
npm.cmd run docs:index
if ($LASTEXITCODE -ne 0) { throw 'Index run 2 failed' }
$second = (Get-FileHash README.md).Hash
$before, $first, $second
if ($before -ne $first -or $first -ne $second) { throw 'Review README changes' }
```

- [ ] ยืนยันว่า Negative Tests ตรวจ missing target พร้อมตำแหน่งและ stale index แบบไม่เขียนไฟล์ใน Fixture ชั่วคราว ไม่ทิ้งไฟล์ทดสอบไว้ใน Repository
- [ ] แยกปัญหาเดิมกับ Regression ด้วย Git baseline บันทึกสิ่งที่แก้และข้อจำกัดของหลักฐาน ไม่รันคำสั่งตัวอย่างในโน้ต

## 3. ตรวจ Specs และปิดงานก่อน Archive

- [ ] ตรวจ `openspec.cmd status --change restructure-knowledge` และ `openspec.cmd status --change add-knowledge-workflow` ว่า artifacts พร้อม แล้วอ่าน `tasks.md` แยกจากสถานะ artifacts
- [ ] เทียบ Delta `restructure-knowledge` กับ Main `knowledge-layout` ครบ 2 Requirements และ 5 Scenarios
- [ ] เทียบ Delta `add-knowledge-workflow` กับ Main `knowledge-maintenance` ครบ 3 Requirements และ 4 Scenarios
- [ ] เทียบข้อความ SHALL, WHEN, THEN, AND และตรวจว่าไม่มี Delta อื่นที่ยังไม่ Sync หากไม่ตรง ห้ามใช้ `--skip-specs` จนกว่าจะแก้และตรวจซ้ำ
- [ ] อัปเดต `tasks.md` และ Verified state ทั้งสอง Change ตามหลักฐานจริง แยกผล Fixture จาก Repository ลบข้อความล้าสมัยเรื่องรอตรวจ links/index
- [ ] ตรวจทุกงานที่ไม่ใช่ Archive ให้เสร็จ หากมีงานรวม Review และ Archive ให้แยกเป็นสองข้อ ติ๊กเฉพาะ Review ที่ทำแล้ว เหลือเฉพาะ Archive ที่ยังไม่เกิดขึ้น
- [ ] รันชุดตรวจในหัวข้อ 4 หลังแก้เอกสารครบ บันทึกผลในช่องก่อน Archive
- [ ] ตรวจ diff สุดท้ายและสร้างจุดกู้คืนก่อน Archive บันทึก `git rev-parse HEAD` เมื่อ commit งานที่ตรวจแล้ว ตรวจ `git status --short` ให้สะอาด

## 4. เกณฑ์ตรวจซ้ำทั้งก่อนและหลัง

รันทีละคำสั่ง บันทึก PASS / FAIL / PENDING พร้อม Exit Code ในบันทึกการตรวจหรือ PR หากแก้ไฟล์ในโปรเจกต์หลังตรวจ ให้ตรวจซ้ำก่อนปิดงาน

| คำสั่ง | เกณฑ์ผ่าน | ก่อน | หลัง |
| --- | --- | --- | --- |
| `npm.cmd test` | ครบ 9 Scenarios ปัจจุบัน 10 Tests, 0 fail, 0 skipped | PENDING | PENDING |
| `npm.cmd run check` | format, lint, links, index ผ่านครบ 4 ขั้น | PENDING | PENDING |
| `openspec.cmd validate --all --strict` | 0 failed และรายการตรงกับสถานะจริง | PENDING | PENDING |
| `openspec.cmd list` | ก่อนพบทั้งสอง Change หลังไม่พบทั้งสอง | PENDING | PENDING |

ถ้า `check` หยุดก่อนครบ ให้แยกรัน `npm.cmd run format:check`, `npm.cmd run lint:md`, `npm.cmd run docs:links` และ `npm.cmd run docs:index:check` แก้แล้วรัน `check` ใหม่ จำนวนไฟล์และลิงก์อาจเปลี่ยนได้ แต่ต้องไม่มีข้อผิดพลาดและ README ต้องเป็นปัจจุบัน

## 5. Archive ทีละ Change

ดำเนินการเมื่อข้อ 1–4 ฝั่งก่อน Archive ผ่านครบเท่านั้น คำสั่งอาจขอการยืนยัน ให้อ่านคำเตือนก่อนตอบ ไม่ใช้ `--yes` เพื่อข้ามการตรวจ

- [ ] รัน `openspec.cmd archive restructure-knowledge --skip-specs` ตรวจ Exit Code และบันทึกชื่อโฟลเดอร์จริงใน `openspec/changes/archive/`
- [ ] ตรวจว่าโฟลเดอร์เดิมหายไป มี artifacts และ Delta ครบที่ปลายทาง และ `openspec.cmd list` ยังแสดง `add-knowledge-workflow`
- [ ] รัน `openspec.cmd archive add-knowledge-workflow --skip-specs` ตรวจ Exit Code และบันทึกชื่อโฟลเดอร์จริง
- [ ] หาก CLI เตือนเรื่อง Tasks ให้ตรวจว่าค้างเฉพาะข้อ Archive ของตัวเอง หากมีข้ออื่นหรือคำเตือนที่ยังอธิบายไม่ได้ ให้หยุด

## 6. ตรวจหลัง Archive

- [ ] ยืนยันว่าทั้งสอง Change ย้ายไปปลายทางถูกต้องอย่างละหนึ่งชุด ไม่เหลือใน active changes และไม่กระทบ Change อื่น
- [ ] เทียบ proposal, design, tasks, specs และ metadata ที่มีอยู่ก่อนย้ายกับปลายทาง ต้องไม่สูญหาย
- [ ] ปิดเฉพาะข้อ Archive ใน `tasks.md` ที่ย้ายแล้วเมื่อยืนยันสำเร็จ หากทีมกำหนดให้ Archive ห้ามแก้ไข ให้บันทึกหลักฐานใน PR แทน
- [ ] ตรวจ `git diff HEAD -- openspec/specs` ต้องไม่มีการเพิ่ม Requirements ซ้ำหรือแก้ Main Specs โดยไม่ตั้งใจ
- [ ] รันหัวข้อ 4 อีกครั้งครบทุกคำสั่ง หากไม่มี Change อื่น คาดว่า strict validation เหลือ 2 Main Specs ไม่ใช่ 4 รายการ และไม่มี active changes
- [ ] ตรวจ `git status --short` และไฟล์ใหม่ก่อน stage เฉพาะรายการที่ตรวจแล้ว จากนั้นตรวจ `git diff --cached --find-renames --stat` และ `git diff --cached --check`
- [ ] บันทึกผลตรวจและข้อยกเว้นใน PR หรือบันทึกทีม Commit ตามนโยบาย ตรวจ working tree และยืนยันสถานะ remote หากต้อง push

## 7. หากไม่ผ่านหรือ Archive สำเร็จเพียงบางส่วน

- [ ] หยุดก่อน Change ถัดไป เก็บข้อความผิดพลาด Exit Code และ `git status --short` ตรวจทั้งต้นทางและปลายทางก่อนลองใหม่
- [ ] ถ้าต้องย้อนกลับ ให้กู้เฉพาะไฟล์ที่ได้รับผลจากจุดกู้คืนที่ตรวจสอบแล้ว ห้ามล้าง working tree หรือเขียนทับงานอื่น
- [ ] แก้สาเหตุ ตรวจสถานะ Specs และ Tasks ใหม่ แล้วรันหัวข้อ 4 ซ้ำ ห้ามรายงานว่าเสร็จจนกว่าผลหลัง Archive ผ่านครบ
