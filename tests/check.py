"""Check what is published from docs, including future project entries."""
import json
import re
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urlsplit

root = Path(__file__).resolve().parents[1] / "docs"
for name in ["index.html", "site.js", "style.css", "editor.js", "editor.html", "projects.json",
             "preview.png", "highlights.pdf", "icon.svg", "fonts/manrope.woff2", "fonts/OFL.txt"]:
    assert (root / name).stat().st_size > 0, name


class Identifiers(HTMLParser):
    def __init__(self):
        super().__init__()
        self.ids = set()

    def handle_starttag(self, tag, attrs):
        value = dict(attrs).get("id")
        if value:
            assert value not in self.ids, f"Duplicate HTML id: {value}"
            self.ids.add(value)


for page in root.glob("*.html"):
    Identifiers().feed(page.read_text(encoding="utf-8"))

projects = json.loads((root / "projects.json").read_text(encoding="utf-8"))
assert isinstance(projects, list) and projects
seen = set()
for item in projects:
    for field in ["title", "id", "category", "question", "summary", "checks", "result", "limit"]:
        assert isinstance(item[field], str) and item[field].strip(), field
    assert re.fullmatch(r"[a-z0-9]+(?:-[a-z0-9]+)*", item["id"])
    assert item["id"] not in seen, "Duplicate project id"
    seen.add(item["id"])
    assert item["category"] in {"Pipelines", "Analytics", "Labs", "Apps", "Other"}
    assert item.get("lab", "generic") in {"payflow", "fleetpulse", "retail", "quickmart", "crm", "generic"}
    for field, minimum, maximum in [("flow", 2, 4), ("tags", 1, 5)]:
        assert isinstance(item[field], list) and minimum <= len(item[field]) <= maximum
        assert all(isinstance(v, str) and v.strip() for v in item[field])
    for field in ("source", "demo"):
        if item.get(field):
            parsed = urlsplit(item[field])
            assert parsed.scheme == "https" and parsed.hostname
            assert not (parsed.username or parsed.password or parsed.query)
print(f"{len(seen)} unique projects and required assets checked.")
