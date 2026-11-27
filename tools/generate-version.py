"""Write the static site's release hash and refresh its asset URLs."""

import argparse
import hashlib
import json
import os
from pathlib import Path
import re


ROOT = Path(__file__).resolve().parents[1]
SITE_EXTENSIONS = {".html", ".css", ".js", ".json"}
SKIP_DIRECTORIES = {"repo", "node_modules", "__pycache__"}
ASSET_LINK = re.compile(r"(<(?:script|link)\b[^>]*?\s(?:src|href)=)(['\"])([^'\"]+)\2", re.I)
VERSION_META = re.compile(r'(<meta name="app-version" content=")[^"]*(">)')


def version_index(html, version):
    def replace_link(match):
        attribute, quote, url = match.groups()
        if url.startswith(("#", "//")) or re.match(r"[a-z][a-z\d+.-]*:", url, re.I):
            return match[0]
        path_and_query, fragment_marker, fragment = url.partition("#")
        path, _, query = path_and_query.partition("?")
        parameters = [part for part in query.split("&") if part and part.split("=", 1)[0] != "v"]
        if version:
            parameters.append("v=" + version)
        query = "?" + "&".join(parameters) if parameters else ""
        return f"{attribute}{quote}{path}{query}{fragment_marker}{fragment}{quote}"

    html = ASSET_LINK.sub(replace_link, html)
    return VERSION_META.sub(lambda match: match[1] + version + match[2], html)


def release_hash(root, index):
    files = []
    for directory, subdirectories, filenames in os.walk(root):
        subdirectories[:] = [name for name in subdirectories
                             if not name.startswith(".") and name not in SKIP_DIRECTORIES]
        for name in filenames:
            path = (Path(directory) / name).relative_to(root)
            if name.startswith(".") or path == Path("version.json"):
                continue
            if path.suffix.lower() in SITE_EXTENSIONS or path.parts[0] == "data":
                files.append(path)

    digest = hashlib.sha256()
    for path in sorted(files, key=Path.as_posix):
        if path == Path("index.html"):
            content = version_index(index, "").encode("utf-8")
        else:
            content = (root / path).read_bytes()
        # Keep the release stable across Git's Windows and Unix text checkouts.
        if b"\0" not in content:
            content = content.replace(b"\r\n", b"\n")
        digest.update(path.as_posix().encode("utf-8") + b"\0")
        digest.update(hashlib.sha256(content).digest())
    return digest.hexdigest()


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--check", action="store_true", help="check generated files without writing")
    args = parser.parse_args()

    index_path = ROOT / "index.html"
    index = index_path.read_text(encoding="utf-8")
    if len(VERSION_META.findall(index)) != 1:
        parser.exit(1, "Expected one app-version meta tag in index.html.\n")
    version = release_hash(ROOT, index)
    outputs = {
        index_path: version_index(index, version),
        ROOT / "version.json": json.dumps({"hash": version}, indent=2) + "\n",
    }
    for path, content in outputs.items():
        if path.exists() and path.read_text(encoding="utf-8") == content:
            continue
        if args.check:
            parser.exit(1, "Release metadata is stale. Run python tools/generate-version.py.\n")
        path.write_text(content, encoding="utf-8", newline="\n")
    print(version)


if __name__ == "__main__":
    main()
