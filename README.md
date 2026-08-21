# PROMPT/LAB · 提示词实验室

> 收录 · 甄选 · 改造 · 高质量中文提示词

一个开源、可贡献的中文提示词库。每则提示词都经过拆解、改写、压力测试——不是模板堆叠场，而是可与语言模型共谋的硬核手艺。复制它，改造它，让它成为你自己的武器。

[English](./README.en.md) | 简体中文

---

## 特性

- **结构化数据**：提示词以 Markdown（含 frontmatter）+ JSON 双格式存储，既可读又便于程序消费。
- **分类清晰**：写作、编程、设计、营销、教育、创意、生活，共 7 大类。
- **压力测试**：每条提示词附带使用说明与可替换变量，开箱即用。
- **校验工具**：内置 Node 脚本校验 frontmatter 完整性与数据一致性。
- **网页 Demo**：根目录 `index.html` 提供新粗野主义风格的可视化浏览界面。
- **欢迎贡献**：标准化模板 + Issue/PR 流程，让提交一条提示词像填一张表。

## 目录结构

```
.
├── prompts/                # 提示词 Markdown 源文件（按分类）
│   ├── writing/            # 写作
│   ├── coding/            # 编程
│   ├── design/            # 设计
│   ├── marketing/         # 营销
│   ├── education/         # 教育
│   ├── creative/          # 创意
│   └── life/              # 生活
├── data/
│   └── prompts.json       # 结构化数据（脚本生成 / 程序消费）
├── scripts/
│   └── validate.js        # 校验脚本：检查 frontmatter 与数据一致性
├── .github/
│   ├── ISSUE_TEMPLATE/    # Issue 模板
│   └── PULL_REQUEST_TEMPLATE.md
├── index.html             # 网页 Demo（静态浏览界面）
├── CONTRIBUTING.md        # 贡献指南
├── CODE_OF_CONDUCT.md     # 行为准则
├── LICENSE                # MIT
└── README.md              # 本文件
```

## 快速开始

### 方式一：直接用提示词

进入 `prompts/<分类>/` 目录，打开任意 `.md` 文件，复制 `## Prompt` 下的代码块，把其中 `<尖括号>` 包裹的变量替换为你的实际内容，粘贴到任意对话式语言模型即可。

### 方式二：用程序消费数据

```bash
# 1. 克隆仓库
git clone https://github.com/skywave226/prompt-lab.git
cd prompt-lab

# 2. 直接读取 JSON
node -e "console.log(require('./data/prompts.json').length, '条提示词')"
```

`data/prompts.json` 的每条记录结构如下：

```json
{
  "no": "001",
  "title": "专栏长文结构师",
  "category": "写作",
  "desc": "把一个模糊的观点，扩展成有起承转合的深度长文骨架。",
  "tags": ["长文", "结构", "观点"],
  "prompt": "你是一位资深专栏作家……"
}
```

### 方式三：本地浏览网页 Demo

`index.html` 是纯静态单页，无需构建。直接用浏览器打开，或在仓库根目录起一个本地服务：

```bash
# Python
python -m http.server 8000
# 然后访问 http://localhost:8000
```

## 提示词格式

每个 `prompts/**/<序号>-<标题>.md` 文件遵循以下结构：

    ---
    no: "001"
    title: "专栏长文结构师"
    category: "写作"
    tags: ["长文", "结构", "观点"]
    ---

    # 专栏长文结构师

    一句话描述这则提示词的用途。

    ## Prompt

    ```
    你是一位资深专栏作家……
    <把尖括号里的内容替换为你的实际输入>
    ```

    ## 使用说明

    - 变量说明、调用建议、注意事项。

### 字段约定

| 字段 | 必填 | 说明 |
|------|------|------|
| `no` | 是 | 三位序号，全局唯一，如 `001` |
| `title` | 是 | 中文标题 |
| `category` | 是 | 必须属于 7 大分类之一 |
| `tags` | 否 | 字符串数组，便于检索 |
| `prompt` | 是 | 正文中的代码块，含 `<变量>` 占位符 |

## 贡献

欢迎提交一条新的提示词，或改进现有条目。请先阅读 [CONTRIBUTING.md](./CONTRIBUTING.md)。

提交前可运行校验脚本自查：

```bash
node scripts/validate.js
```

## 许可证

[MIT](./LICENSE)

提示词文本与代码均适用 MIT 许可证——可商用、可修改、可分发，仅需保留版权声明。
