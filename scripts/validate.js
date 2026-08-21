#!/usr/bin/env node
// PROMPT/LAB 校验脚本
// 校验内容：
//   1. prompts/ 下所有 .md 的 frontmatter 字段完整且合法
//   2. category 属于 7 大分类之一
//   3. no 为三位数字且全局唯一
//   4. 正文存在 ## Prompt 代码块
//   5. data/prompts.json 与 prompts/ 目录条目一一对应
//
// 用法： node scripts/validate.js

const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const PROMPTS_DIR = path.join(ROOT, 'prompts');
const DATA_FILE = path.join(ROOT, 'data', 'prompts.json');

const CATEGORIES = ['写作', '编程', '设计', '营销', '教育', '创意', '生活'];
const REQUIRED_FIELDS = ['no', 'title', 'category', 'tags'];

let errors = [];
let warnings = [];
let checked = 0;

/* ---------- 工具函数 ---------- */

function parseFrontmatter(content) {
  const m = content.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/);
  if (!m) return { data: null, body: content };
  const fmText = m[1];
  const body = m[2];
  const data = {};
  fmText.split(/\r?\n/).forEach(line => {
    const mm = line.match(/^(\w+):\s*(.*)$/);
    if (!mm) return;
    const key = mm[1];
    let val = mm[2].trim();
    if (val.startsWith('[') && val.endsWith(']')) {
      val = val.slice(1, -1)
        .split(',')
        .map(s => s.trim().replace(/^["']|["']$/g, ''))
        .filter(Boolean);
    } else if (/^["']/.test(val) && /["']$/.test(val)) {
      val = val.slice(1, -1);
    }
    data[key] = val;
  });
  return { data, body };
}

function extractPrompt(body) {
  const m = body.match(/##\s*Prompt\s*\r?\n\s*```\r?\n([\s\S]*?)\r?\n```/);
  return m ? m[1] : null;
}

function walk(dir) {
  let results = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results = results.concat(walk(full));
    } else if (entry.isFile() && entry.name.endsWith('.md')) {
      results.push(full);
    }
  }
  return results;
}

/* ---------- 校验 Markdown ---------- */

function validateMarkdown(file, seenNos) {
  const rel = path.relative(ROOT, file);
  const content = fs.readFileSync(file, 'utf8');
  const { data, body } = parseFrontmatter(content);

  if (!data) {
    errors.push(`${rel}: 缺少 frontmatter（--- ... ---）`);
    return;
  }

  // 必填字段
  for (const f of REQUIRED_FIELDS) {
    if (data[f] === undefined || data[f] === '') {
      errors.push(`${rel}: 缺少必填字段 "${f}"`);
    }
  }

  // no 格式与唯一性
  if (data.no) {
    if (!/^\d{3}$/.test(data.no)) {
      errors.push(`${rel}: no "${data.no}" 不是三位数字`);
    } else if (seenNos.has(data.no)) {
      errors.push(`${rel}: no "${data.no}" 与 ${seenNos.get(data.no)} 重复`);
    } else {
      seenNos.set(data.no, rel);
    }
  }

  // category 合法性
  if (data.category && !CATEGORIES.includes(data.category)) {
    errors.push(`${rel}: category "${data.category}" 不在 ${CATEGORIES.join('/')} 之中`);
  }

  // tags 类型
  if (data.tags !== undefined && !Array.isArray(data.tags)) {
    warnings.push(`${rel}: tags 不是数组格式，建议写成 ["a", "b"]`);
  }

  // prompt 代码块
  const prompt = extractPrompt(body);
  if (!prompt) {
    errors.push(`${rel}: 正文缺少 "## Prompt" 下的代码块`);
  }

  checked++;
}

/* ---------- 校验 JSON 一致性 ---------- */

function validateJson(seenNos) {
  if (!fs.existsSync(DATA_FILE)) {
    warnings.push('data/prompts.json 不存在，跳过一致性校验');
    return { jsonCount: 0 };
  }

  let json;
  try {
    json = JSON.parse(fs.readFileSync(DATA_FILE, 'utf8'));
  } catch (e) {
    errors.push(`data/prompts.json: JSON 解析失败 — ${e.message}`);
    return { jsonCount: 0 };
  }

  if (!Array.isArray(json)) {
    errors.push('data/prompts.json: 顶层不是数组');
    return { jsonCount: 0 };
  }

  const jsonNos = new Set();
  json.forEach((item, i) => {
    const ctx = `data/prompts.json[${i}]`;
    for (const f of ['no', 'title', 'category', 'prompt']) {
      if (item[f] === undefined) errors.push(`${ctx}: 缺少字段 "${f}"`);
    }
    if (item.no) {
      if (jsonNos.has(item.no)) errors.push(`${ctx}: no "${item.no}" 重复`);
      jsonNos.add(item.no);
      if (!seenNos.has(item.no)) {
        errors.push(`${ctx}: no "${item.no}" 在 prompts/ 目录中找不到对应 .md`);
      }
    }
    if (item.category && !CATEGORIES.includes(item.category)) {
      errors.push(`${ctx}: category "${item.category}" 非法`);
    }
  });

  // 反向：Markdown 里有但 JSON 没有的
  for (const no of seenNos.keys()) {
    if (!jsonNos.has(no)) {
      errors.push(`no "${no}" 存在于 prompts/ 但 data/prompts.json 缺失`);
    }
  }

  return { jsonCount: json.length };
}

/* ---------- 主流程 ---------- */

function main() {
  console.log('PROMPT/LAB 校验\n' + '='.repeat(40));

  if (!fs.existsSync(PROMPTS_DIR)) {
    console.error(`找不到 prompts/ 目录: ${PROMPTS_DIR}`);
    process.exit(1);
  }

  const files = walk(PROMPTS_DIR);
  const seenNos = new Map();

  files.forEach(f => validateMarkdown(f, seenNos));
  const { jsonCount } = validateJson(seenNos);

  console.log(`\n检查 ${files.length} 个 Markdown 文件，data/prompts.json 含 ${jsonCount} 条`);
  console.log(`通过 ${checked} 条，警告 ${warnings.length} 条，错误 ${errors.length} 条\n`);

  warnings.forEach(w => console.log(`  ! ${w}`));
  errors.forEach(e => console.log(`  x ${e}`));

  if (errors.length > 0) {
    console.log(`\n失败：${errors.length} 个错误`);
    process.exit(1);
  }
  console.log('全部通过 ✓');
  process.exit(0);
}

main();
