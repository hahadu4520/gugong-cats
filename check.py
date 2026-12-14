"""Check the self-contained Cloudflare Pages release using only Python 3."""
import gzip
import hashlib
import json
import re
from pathlib import Path

root = Path(__file__).resolve().parent / "public"
files = [p for p in root.rglob("*") if p.is_file()]
for p in files:
    assert not p.is_symlink() and root in p.resolve().parents, p
    assert 0 < p.stat().st_size <= 25 * 1024 * 1024, p
    assert not any(part.startswith(".") for part in p.relative_to(root).parts), p
    assert p.suffix in {".js", ".css", ".html", ".jpg", ".png", ".bin", ".txt", ".json"} or p.name == "_headers", p
    if p.suffix == ".bin":
        with gzip.open(p, "rb") as archive:
            while archive.read(1024 * 1024):
                pass
    if p.parent == root / "play/assets":
        digest = p.stem.rsplit("-", 1)[-1]
        data = p.read_bytes()
        versions = [data]
        if p.suffix == ".js":
            versions.append(data.replace(b"\r\n", b"\n"))
        assert digest in [hashlib.sha256(b).hexdigest()[:12] for b in versions], p

for name in ("index.html", "play/index.html", "quick/index.html", "_worker.js",
             "_headers", "_routes.json", "cover.jpg", "robots.txt", "404.html"):
    assert (root / name).is_file(), name
routes = json.loads((root / "_routes.json").read_text(encoding="utf8"))
assert set(routes["include"]) == {"/", "/index.html"}
for p in files:
    if p.suffix not in {".html", ".css", ".js"}:
        continue
    source = p.read_text(encoding="utf8")
    for url in re.findall(r"""['"](\.?/assets/[a-zA-Z0-9_.-]+)['"]""", source):
        page = root / p.relative_to(root).parts[0]
        assert (page / url.lstrip("/")).is_file(), (p, url)
print("Pages OK |", len(files), "files |", sum(p.stat().st_size for p in files), "bytes")
