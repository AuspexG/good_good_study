# Review-kit 编写协议 (AUTHORING)

Review-kit 用来为大学课程制作“按章复习”的单文件网页：每章包含核心定义、定理、公式、例题（可展开解答）和自测题（点击显示答案，可标记“会了 / 没掌握”，记录保存在浏览器本地）。公式由 KaTeX 渲染。

## 目录结构

```
review-kit/
  shell.html      # 页面模板（样式 + 运行时），所有课程共用，不要为单门课修改
  build.py        # 构建脚本
  check.js        # 浏览器检查脚本（Playwright）
  vendor/katex/   # 内联用的 KaTeX 0.16.11（MIT），构建时整体嵌入，页面无需联网
  AUTHORING.md    # 本文件
courses/
  <slug>/
    content.js    # 课程内容（唯一需要编写的文件）
    index.html    # 构建产物（提交到仓库，可直接用浏览器打开或发布为 Artifact）
```

`<slug>` 用小写英文短横线，例如 `complex-analysis`、`ode`、`numerical-analysis`。

## 构建

```bash
python3 review-kit/build.py courses/<slug>
```

脚本把 `content.js` 原样内联进 `shell.html` 的数据位，生成 `courses/<slug>/index.html`。修改 `shell.html` 后请重建所有课程：`python3 review-kit/build.py courses/*/`。

## content.js 格式

`content.js` 是普通 JavaScript，只调用一次 `COURSE({...})`。运行时提供标签函数 `R`（即 `String.raw`），**所有含 LaTeX 的文本都用 ``R`...` `` 书写**，这样反斜杠无需转义。

```js
COURSE({
  id: 'complex-analysis',          // 唯一 id，用作本地存储键
  title: '复变函数 复习',
  subtitle: '按章节梳理 · 定义 / 定理 / 例题 / 自测',
  source: '余家荣《复变函数》第五版',
  macros: { '\\C': '\\mathbb{C}' },  // 可选：额外 KaTeX 宏
  chapters: [
    {
      id: 'ch1',                     // 用于 URL #ch1
      num: '第一章',                 // 可选：显示编号
      title: '复数与复变函数',
      summary: R`一句话概述本章（可含 $z$ 公式）。`,
      goals: [R`会把复数在代数式、三角式、指数式间转换`],   // 可选：复习目标
      sections: [
        { title: '1.1 复数', items: [
          { type: 'def', title: '复数的模与辐角', body: R`...` },
          { type: 'example', title: '求 $\sqrt[3]{-8}$', body: R`题目……`, solution: R`解答……` },
        ]},
      ],
      quiz: [
        { q: R`问题（可含公式）`, a: R`答案与简要理由` },
      ],
    },
  ],
});
```

### 条目类型 `type`

| type | 显示 | 用途 |
|---|---|---|
| `def` | 定义 | 概念定义 |
| `thm` | 定理 | 定理、性质、判别法（证明思路可放 `solution`，显示为“展开”） |
| `formula` | 公式 | 需要记住的公式、计算表 |
| `example` | 例题 | 典型例题，`solution` 为可展开的解答 |
| `note` | 要点 | 方法总结、联系与对比 |
| `warn` | 易错 | 常见错误、条件陷阱 |

### 文本规则

- 行内公式 `$...$`，独立公式 `$$...$$`（也支持 `\(...\)`、`\[...\]`）。
- 空行分段；可以直接写 HTML（`<ul>`、`<table>`、`<b>` 等）。以 `<ul>/<ol>/<table>/<div>/<p>` 开头的段落不会再被包一层 `<p>`。
- 文本中不得出现 `</script`。需要字面美元符号时写 `\$`。
- **标题、题目等所有含 LaTeX 或 `$` 的字段都用 ``R`...` ``**：普通 `'...'`/`"..."` 字符串会吞掉反斜杠（`\f`、`\b` 变成控制字符）。build.py 会对此给出警告。
- 在 ``R`...` `` 中不要写 `${`（会被当作 JS 插值）；`$` 后紧跟 `{` 时写成 `$ {`。build.py 会对此给出警告。
- 公式里的 `<`、`>` 可以直接写（运行时会在 `$...$` 内自动转义）；公式外的正文仍是 HTML，字面小于号写 `&lt;`。
- 不要在 content.js 里再声明 `R` 或 `COURSE`，它们由 shell 提供。
- 内置宏：`\Re \Im \Res \Arg \Ln`。其他宏放到 `macros`。
- 正文用中文，术语与教材一致；章节顺序、编号跟随教材目录。

## 内容协议（每章应包含）

1. **summary**：一两句话说明本章在全书中的作用。
2. **goals**：3–6 条可检验的复习目标（“会……”“能判断……”）。
3. **sections**：按教材小节组织。每节至少包括该节的核心定义和定理；重要公式单独用 `formula`；每章至少 2 道 `example`，解答写出关键步骤，不只给结果。
4. **warn**：每章至少 1 条易错点。
5. **quiz**：每章 5–10 题，覆盖概念判断、计算、定理条件；答案给出结论和一句理由。

## 质量检查

- 构建后用浏览器打开 `index.html`：每章都能从目录进入，没有红色的 KaTeX 报错文字。
- 自动检查：`node review-kit/check.js courses/<slug>/index.html [--shots <目录>]`，逐章报告条目数、自测题数、KaTeX 错误数和未渲染的 `$`，全部为 0 时退出码为 0。
- 最小示例见 `courses/_example/content.js`。
- 内容以教材为准，不确定的结论宁可不写。
