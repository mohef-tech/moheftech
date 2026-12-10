# Workspace Rules - moheftech

Before auditing, designing, writing UI/copy, or editing any code in this project, always read and follow `.agents/skills/mohef-skills/SKILL.md`, `.agents/skills/ui-ux-pro-max-skill/SKILL.md`, and `.agents/skills/modern-web-guidance/SKILL.md` first. Use the Context7 skill whenever initializing libraries or writing framework-specific code so implementation matches current official documentation.

## Mandatory Defaults
- Follow the `Communication Rules` in `.agents/skills/mohef-skills/SKILL.md`: respond in Indonesian, execute strictly 1 step at a time and wait for user confirmation before continuing, and do not write post-task summaries unless explicitly asked.
- For UI work: if `docs/DESIGN_DIRECTION.md` does not exist yet, discuss and establish the visual direction with the user first and save the approved result to `docs/DESIGN_DIRECTION.md` before writing any frontend UI code. If it already exists, read and follow it strictly.
- V1 is a static website with no database/admin. Do not choose the tech stack in the design session; the stack is decided after `docs/DESIGN_DIRECTION.md` is locked. Do not invent packages, prices, SLA, testimonials, numbers, client names, or business-entity status.
- Do not reuse code, palette, or typography from the old company website (repo `company-moheftech`).

## Source of Truth & Documentation (`docs/`)
- Wajib membaca dan mematuhi `docs/PRD-v1.md` sebagai source of truth untuk seluruh batasan V1: tiga kelompok solusi sejajar (IT Terurus, Software & AI, Infrastruktur & Perangkat) dengan aturan batas 01 vs 03, lima segmen, bukti hanya nama segmen tanpa nama instansi, satu CTA Konsultasi Gratis ke WhatsApp, wilayah tahap awal Mojokerto, proses kerja 3 tahap, katalog v1 indeks saja, dan identitas /tentang minimal dan aman.
- Baca `docs/PROGRESS.md` HANYA jika kehilangan konteks proyek atau diminta secara eksplisit. Namun, WAJIB memperbarui `docs/PROGRESS.md` secara mandiri setiap kali berhasil menyelesaikan suatu langkah besar.
