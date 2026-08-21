# PROMPT/LAB · Prompt Laboratory

> Curate · Refine · Remix · High-quality Chinese-language prompts

An open-source, community-driven Chinese prompt library. Every prompt here has been dissected, rewritten, and stress-tested — not a pile of templates, but a craft for conspiring with language models. Copy it, remix it, make it your own weapon.

简体中文 | [English](./README.md)

---

## Features

- **Structured data**: Prompts are stored in both Markdown (with frontmatter) and JSON, readable by humans and consumable by programs.
- **Clear taxonomy**: Seven categories — Writing, Coding, Design, Marketing, Education, Creative, Life.
- **Battle-tested**: Each prompt ships with usage notes and replaceable variables, ready to use out of the box.
- **Validation tooling**: A built-in Node script checks frontmatter completeness and data consistency.
- **Web demo**: The root-level `index.html` provides a neo-brutalist visual browser.
- **Contribution-friendly**: Standardized templates and Issue/PR workflows make submitting a prompt as easy as filling a form.

## Directory structure

```
.
├── prompts/                # Prompt Markdown sources (by category)
│   ├── writing/            # 写作
│   ├── coding/             # 编程
│   ├── design/             # 设计
│   ├── marketing/          # 营销
│   ├── education/          # 教育
│   ├── creative/           # 创意
│   └── life/               # 生活
├── data/
│   └── prompts.json        # Structured data (script-generated / program-readable)
├── scripts/
│   └── validate.js         # Validator: checks frontmatter & data consistency
├── .github/
│   ├── ISSUE_TEMPLATE/     # Issue templates
│   └── PULL_REQUEST_TEMPLATE.md
├── index.html             # Web demo (static browser)
├── CONTRIBUTING.md        # Contribution guide
├── CODE_OF_CONDUCT.md     # Code of conduct
├── LICENSE                # MIT
└── README.en.md           # This file
```

## Quick start

### Option A: Use a prompt directly

Open any `.md` file under `prompts/<category>/`, copy the code block under `## Prompt`, replace the `<angle-bracket>` variables with your actual content, and paste it into any conversational language model.

### Option B: Consume the data programmatically

```bash
# 1. Clone the repo
git clone https://github.com/skywave226/prompt-lab.git
cd prompt-lab

# 2. Read the JSON directly
node -e "console.log(require('./data/prompts.json').length, 'prompts')"
```

Each record in `data/prompts.json` looks like:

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

### Option C: Browse the web demo locally

`index.html` is a static single-page app with no build step. Open it directly in a browser, or serve the root:

```bash
# Python
python -m http.server 8000
# Then visit http://localhost:8000
```

## Prompt format

Each `prompts/**/<no>-<title>.md` file follows this structure:

    ---
    no: "001"
    title: "专栏长文结构师"
    category: "写作"
    tags: ["长文", "结构", "观点"]
    ---

    # 专栏长文结构师

    A one-line description of what this prompt does.

    ## Prompt

    ```
    你是一位资深专栏作家……
    <replace angle-bracket variables with your actual input>
    ```

    ## 使用说明

    - Variable notes, usage tips, caveats.

### Field conventions

| Field | Required | Description |
|-------|----------|-------------|
| `no` | Yes | Three-digit global unique id, e.g. `001` |
| `title` | Yes | Chinese title |
| `category` | Yes | Must be one of the 7 categories |
| `tags` | No | String array for searchability |
| `prompt` | Yes | The code block in the body, with `<variable>` placeholders |

## Contributing

New prompts and improvements to existing entries are welcome. Please read [CONTRIBUTING.md](./CONTRIBUTING.md) first.

Run the validator before submitting:

```bash
node scripts/validate.js
```

## License

[MIT](./LICENSE)

Both prompt text and code are licensed under MIT — commercial use, modification, and distribution permitted, provided the copyright notice is retained.
