#!/usr/bin/env python3
"""Build a course review page: inline courses/<slug>/content.js into review-kit/shell.html.

Usage:  python3 review-kit/build.py courses/<slug> [more course dirs...]
Output: courses/<slug>/index.html  (one self-contained file; KaTeX and its fonts are inlined)
"""
import pathlib
import re
import sys

KIT = pathlib.Path(__file__).resolve().parent
SHELL = KIT / "shell.html"
MARK = "/*__COURSE_DATA__*/"


def build(course_dir: pathlib.Path) -> pathlib.Path:
    src = course_dir / "content.js"
    content = src.read_text(encoding="utf-8")
    if re.search(r"</script", content, re.I):
        sys.exit(f"{src}: content must not contain '</script' (write it as '<\\/script')")
    if "COURSE(" not in content:
        sys.exit(f"{src}: content.js must call COURSE({{...}})")
    for i, line in enumerate(content.splitlines(), 1):
        if "${" in line:
            print(f"warning: {src}:{i}: '${{' inside R`...` starts JS interpolation; write '$ {{' or '$\\{{'")
        if re.search(r"""\b(title|body|solution|summary|q|a)\s*:\s*(['"])(?:(?!\2).)*?(?<!\\)\\[A-Za-z]""", line):
            print(f"warning: {src}:{i}: LaTeX in a quoted string loses its backslashes; use R`...`")
    m = re.search(r"""\btitle\s*:\s*(?:R`([^`]*)`|["']([^"']*)["'])""", content)
    title = (m.group(1) or m.group(2)) if m else course_dir.name
    shell = SHELL.read_text(encoding="utf-8")
    assert MARK in shell, "shell.html lost its data marker"
    vend = KIT / "vendor" / "katex"
    out = shell.replace("__TITLE__", title.replace("<", "&lt;"))
    for mark, f in (("/*__KATEX_CSS__*/", "katex.inline.css"),
                    ("/*__KATEX_JS__*/", "katex.min.js"),
                    ("/*__KATEX_AUTORENDER__*/", "auto-render.min.js")):
        assert mark in out, f"shell.html lost marker {mark}"
        out = out.replace(mark, (vend / f).read_text(encoding="utf-8"))
    out = out.replace(MARK, content)
    dest = course_dir / "index.html"
    dest.write_text(out, encoding="utf-8")
    return dest


if __name__ == "__main__":
    if len(sys.argv) < 2:
        sys.exit(__doc__)
    for d in sys.argv[1:]:
        print("built", build(pathlib.Path(d)))
