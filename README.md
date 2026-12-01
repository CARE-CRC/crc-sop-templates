<div align="center">

<img src="https://raw.githubusercontent.com/CARE-CRC/.github/main/profile/assets/care-logo.svg" alt="C.A.R.E." width="360" />

<a href="https://github.com/CARE-CRC/crc-sop-templates/blob/main/README_CN.md"><img src="https://img.shields.io/badge/中文-Chinese-e74c3c?style=for-the-badge" alt="中文" /></a>
<a href="https://github.com/CARE-CRC/crc-sop-templates/blob/main/README.md"><img src="https://img.shields.io/badge/EN-English-2ea043?style=for-the-badge" alt="English" /></a>

<br />

# CRC SOP Templates

### Editable standard operating procedure templates for clinical trial coordination

[![License: MIT](https://img.shields.io/badge/License-MIT-2ea043?style=flat-square)](LICENSE)
[![Site](https://img.shields.io/badge/Site-GitHub%20Pages-39d0d8?style=flat-square)](https://care-crc.github.io/crc-sop-templates/)

</div>

---

> 🌐 **Language:** English · [Chinese](README_CN.md) · [Organization](https://github.com/CARE-CRC) · [Homepage](https://care-crc.github.io/)

---
## What it does

A bilingual library of **six editable SOP templates** for clinical research coordinators, each structured with Purpose, Scope, Responsibilities, Procedure and Records:

1. Informed Consent Management
2. Study Visit Management
3. Data Entry & Source Verification
4. AE / SAE Reporting
5. Essential Document Control
6. Protocol Deviation Management

- Full EN / 中文 toggle across the interface and every template.
- Templates are **starting points** based on common practice — adapt to your institution's SOPs, current regulations and the approved protocol before use.
- Source data lives in [`sops.json`](sops.json) for easy editing.

> ⚠️ Templates are educational references, not official SOPs. Review and approve them locally before any use.

## Run locally

```bash
python3 -m http.server 8000
# open http://localhost:8000/
```

## Structure

| File | Purpose |
| :--- | :--- |
| `index.html` | Bilingual template library (Pages entry) |
| `i18n.js` | EN / 中文 interface strings |
| `sops.json` | 6 SOP templates, EN + 中文 content |
| `README.md` / `README_CN.md` | This documentation |

---

<div align="center">

<sub>Care as Root, Evidence as Proof · 以关怀为根，以证据为证</sub>

<sub>Part of [C.A.R.E.](https://github.com/CARE-CRC) — Compliance · Accuracy · Rigor · Ethics.</sub>

</div>
