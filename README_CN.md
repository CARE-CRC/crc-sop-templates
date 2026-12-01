<div align="center">

<img src="https://raw.githubusercontent.com/CARE-CRC/.github/main/profile/assets/care-logo.svg" alt="C.A.R.E." width="360" />

<a href="https://github.com/CARE-CRC/crc-sop-templates/blob/main/README.md"><img src="https://img.shields.io/badge/EN-English-2ea043?style=for-the-badge" alt="English" /></a>
<a href="https://github.com/CARE-CRC/crc-sop-templates/blob/main/README_CN.md"><img src="https://img.shields.io/badge/中文-Chinese-e74c3c?style=for-the-badge" alt="中文" /></a>

<br />

# CRC SOP 模板库

### 面向临床试验协调的可编辑标准操作规程模板

[![License: MIT](https://img.shields.io/badge/License-MIT-2ea043?style=flat-square)](LICENSE)
[![Site](https://img.shields.io/badge/站点-GitHub%20Pages-39d0d8?style=flat-square)](https://care-crc.github.io/crc-sop-templates/)

</div>

---

> 🌐 **语言：** [英文](README.md) · 中文 · [组织](https://github.com/CARE-CRC) · [主页](https://care-crc.github.io/)

---
## 功能

面向临床研究协调员的中英双语**六份可编辑 SOP 模板**，每份均包含目的、范围、职责、流程与记录五个部分：

1. 知情同意管理
2. 研究访视管理
3. 数据录入与源数据核查
4. AE / SAE 报告
5. 必备文件管理
6. 方案偏离管理

- 界面与每份模板均支持完整中英文切换。
- 模板是**基于通用实践的起点**——使用前请结合本机构 SOP、现行法规与已批准方案调整。
- 源数据存储于 [`sops.json`](sops.json)，便于编辑。

> ⚠️ 模板为教育性参考，非正式 SOP；使用前须经本机构审阅与批准。

## 本地运行

```bash
python3 -m http.server 8000
# 打开 http://localhost:8000/
```

## 结构

| 文件 | 用途 |
| :--- | :--- |
| `index.html` | 双语模板库（Pages 入口） |
| `i18n.js` | 中英文界面词条 |
| `sops.json` | 6 份 SOP 模板，中英双语内容 |
| `README.md` / `README_CN.md` | 本文档 |

---

<div align="center">

<sub>以关怀为根，以证据为证 · Care as Root, Evidence as Proof</sub>

<sub>属于 [C.A.R.E.](https://github.com/CARE-CRC)——合规 · 精准 · 严谨 · 伦理。</sub>

</div>
