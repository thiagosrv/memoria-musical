"""Confere os arquivos gerados pelo next build sem acessar serviços externos."""
import json
from pathlib import Path
import xml.etree.ElementTree as ET
from html.parser import HTMLParser
from urllib.parse import urlsplit

class Page(HTMLParser):
    def __init__(self, file):
        super().__init__()
        self.links = []
        self.destinations = set()
        self.meta = {}
        self.canonical = []
        self.structured = []
        self.schema = False
        self.feed(file.read_text(encoding="utf-8"))

    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if tag == "a":
            self.links.append(a.get("href", ""))
        if "id" in a:
            self.destinations.add(a["id"])
        if tag == "meta":
            self.meta[a.get("name") or a.get("property")] = a.get("content")
        if tag == "link" and a.get("rel") == "canonical":
            self.canonical.append(a["href"].rstrip("/"))
        if tag == "script":
            self.schema = a.get("type") == "application/ld+json"

    def handle_data(self, text):
        if self.schema:
            self.structured.extend(json.loads(text)["@graph"])

    def handle_endtag(self, tag):
        if tag == "script":
            self.schema = False

build = Path(".next/server/app")
paths = {"/", "/editorial", "/acervo", "/bandas"}
catalog = json.loads(Path("data/bands.json").read_text(encoding="utf-8"))
bands = {"/bandas/" + band["slug"]: band for band in catalog}
assert len(bands) == len(catalog) >= 200
assert len({band["history"] for band in catalog}) == len(catalog)
assert len({band["tip"] for band in catalog}) == len(catalog)
paths.update(bands)
articles = {"/artigos/" + file.stem for file in Path("content").glob("*.md")}
paths.update(articles)
sitemap = ET.parse(build / "sitemap.xml.body")
urls = [loc.text for loc in sitemap.findall(".//{*}loc")]
assert len(paths) == len(urls) and {urlsplit(url).path for url in urls} == paths
pages = {}
for url in urls:
    path = urlsplit(url).path
    pages[path] = page = Page(build / ((path.lstrip("/") or "index") + ".html"))
    assert page.canonical == [url.rstrip("/")], path
    assert all(page.meta.get(k) for k in ("description", "og:title", "og:image")), path
    assert page.structured, path
    if path in bands:
        band = bands[path]
        graph = {obj["@type"]: obj for obj in page.structured}
        group = graph["MusicGroup"]
        assert graph["BreadcrumbList"] and group["name"] == band["name"], path
        assert group["description"] == band["history"] and band["song"] in page.meta["description"], path
        assert band["source"] in page.links and band["source"].startswith("https://"), path
        assert len(set(band["members"])) == len(band["members"]) >= 2, path
        albums = band["albums"]
        assert len(group["album"]) == len(albums) > 0, path
        assert albums == sorted(albums, key=lambda record: record["year"]), path
        assert all(record["title"] and band["year"] <= record["year"] <= 2025 for record in albums), path
        assert any(link in bands and link != path for link in page.links), path
    if path in articles:
        schema = {obj["@type"]: obj for obj in page.structured}
        assert schema["Article"]["citation"] and schema["BreadcrumbList"], path
        assert any(link in articles and link != path for link in page.links) or len(articles) == 1
assert set(bands).issubset(pages["/bandas"].links)
assert len({pages[p].meta["description"] for p in bands}) == len(bands)
assert articles.issubset(pages["/acervo"].links)
for path, page in pages.items():
    for link in page.links:
        url = urlsplit(link)
        if url.scheme or url.netloc or url.path == "/feed.xml":
            continue
        target = url.path or path
        assert target in pages, (path, link)
        assert not url.fragment or url.fragment in pages[target].destinations, (path, link)
print(f"{len(pages)} páginas verificadas, incluindo {len(articles)} matérias e {len(bands)} bandas.")
