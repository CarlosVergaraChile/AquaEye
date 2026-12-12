"""Build a single offline HTML using local modules, no installs or server."""
from pathlib import Path
import re

base = Path(__file__).resolve().parent / "decision-desk"
html = (base / "index.html").read_text(encoding="utf-8")
# Inline the three modules in dependency order. Keep each scope isolated.
for filename in ("model.js", "import-csv.js", "brief.js"):
    source = (base / filename).read_text(encoding="utf-8")
    names = re.findall(r"^export function (\w+)", source, flags=re.M)
    source = re.sub(r'^import .*?;$', '', source, flags=re.M)
    source = re.sub(r"^export ", "", source, flags=re.M)
    if "</script" in source.lower():
        raise ValueError("Unexpected end of script")
    exports = "{" + ",".join(names) + "}"
    wrapper = f"const {exports}=(()=>{{\n{source}\nreturn {exports};\n}})();"
    html, count = re.subn(r'^import .*? from "\./' + re.escape(filename) + r'";$',
                          lambda match: wrapper, html, flags=re.M)
    if count != 1:
        raise ValueError(f"Missing import for {filename}")
Path("AquaEye.html").write_text(html, encoding="utf-8")
