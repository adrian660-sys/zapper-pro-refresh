#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Export zapper-pro.si content via curl + WP REST API."""

import json
import os
import re
import subprocess
import html as html_lib
from datetime import datetime, timezone
from pathlib import Path
from urllib.parse import urlparse

BASE = "https://zapper-pro.si"
API = f"{BASE}/wp-json/wp/v2"
ROOT = Path(__file__).resolve().parent.parent
CONTENT = ROOT / "content"
PAGES_DIR = CONTENT / "pages"
POSTS_DIR = CONTENT / "posts"
IMAGES_DIR = ROOT / "public" / "images"

NAVIGATION = [
    {"label": "Domov", "href": "/"},
    {
        "label": "Zapper Info",
        "href": "/zapper/",
        "children": [
            {"label": "Kaj je Zapper?", "href": "/kaj-je-zapper/"},
            {"label": "Frekvencna Tehnologija", "href": "/frekvencna-tehnologija/"},
            {
                "label": "Zgodovina Zapperja",
                "href": "/zgodovina-zapperja/",
                "children": [
                    {"label": "Jacques-Arsene d'Arsonval", "href": "/zgodovina-zapperja/jacques-arsene-darsonval/"},
                    {"label": "Georges Lakhovsky", "href": "/zgodovina-zapperja/georges-lakhovsky/"},
                    {"label": "Dr. Royal Raymond Rife", "href": "/zgodovina-zapperja/dr-royal-raymond-rife/"},
                ],
            },
            {"label": "Osnovni pojmi o Zapperju", "href": "/osnovni-pojmi-o-zapperju/"},
        ],
    },
    {
        "label": "Delovanje & Frekvence",
        "href": "/delovanje/",
        "children": [
            {"label": "Zapper-Pro", "href": "/delovanje/zapper-pro/"},
            {"label": "Delovanje Zapperja", "href": "/delovanje/delovanje-zapperja/"},
            {"label": "Zapper-Pro & 11. Harmonic Resonance Frequency", "href": "/frekvencna-tehnologija/zapper-pro-11-harmonic-resonance-frequency/"},
            {"label": "F-Gen", "href": "/delovanje/f-gen/"},
            {"label": "S-zapp - skalarna energija", "href": "/delovanje/s-zapp/"},
            {"label": "E.T.D.F.L. - slovenska izdaja", "href": "/delovanje/e-t-d-f-l-slovenska-izdaja/"},
            {"label": "Frekvence Meridianov", "href": "/frekvence-meridianov/"},
        ],
    },
    {
        "label": "Skupnost Zapper-Pro",
        "href": "/skupnost-zapper-pro/",
        "children": [
            {"label": "Forum", "href": "/skupnost-zapper-pro/forum/"},
            {"label": "Skupine", "href": "/skupnost-zapper-pro/skupine/"},
            {"label": "Sporocila", "href": "/skupnost-zapper-pro/sporocila/"},
            {"label": "Druzbeni zid", "href": "/skupnost-zapper-pro/druzbeni-zid/"},
            {"label": "Prijava", "href": "/skupnost-zapper-pro/prijava/"},
            {"label": "Registracija", "href": "/skupnost-zapper-pro/registracija/"},
        ],
    },
    {"label": "Cenik Zapper-Pro", "href": "/zapper-pro-cenik/"},
    {"label": "Spletna Trgovina", "href": "/spletna-trgovina/"},
    {"label": "Pogosta Vprasanja", "href": "/pogosta-vprasanja/"},
    {"label": "Iskalnik", "href": "/iskalnik-zapper-pro-si/"},
    {
        "label": "O Nas",
        "href": "/o-nas/",
        "children": [
            {"label": "Kontakt", "href": "/kontakt/"},
            {"label": "ETDFL Projekt", "href": "/o-nas/etdfl-projekt/"},
            {"label": "Schumannova Resonanca", "href": "/schumannova-resonanca/"},
        ],
    },
]


def curl_json(url: str):
    result = subprocess.run(
        ["curl", "-sL", url],
        capture_output=True,
        text=True,
        check=True,
    )
    return json.loads(result.stdout)


def curl_headers(url: str) -> dict:
    result = subprocess.run(
        ["curl", "-sLI", url],
        capture_output=True,
        text=True,
        check=True,
    )
    headers = {}
    for line in result.stdout.splitlines():
        if ":" in line:
            k, v = line.split(":", 1)
            headers[k.strip().lower()] = v.strip()
    return headers


def decode_html(text: str) -> str:
    text = html_lib.unescape(text)
    return re.sub(r"<[^>]+>", "", text).strip()


def link_to_path(link: str) -> str:
    p = urlparse(link).path
    if not p.endswith("/"):
        p += "/"
    return p


def fetch_all(endpoint: str) -> list:
    items = []
    page = 1
    total_pages = 1
    while page <= total_pages:
        headers = curl_headers(f"{endpoint}?per_page=100&page={page}")
        total_pages = int(headers.get("x-wp-totalpages", "1"))
        batch = curl_json(f"{endpoint}?per_page=100&page={page}")
        items.extend(batch)
        page += 1
    return items


def fetch_featured_image(media_id: int):
    if not media_id:
        return None
    try:
        data = curl_json(f"{API}/media/{media_id}")
        return data.get("source_url")
    except Exception:
        return None


def download_image(url: str):
    if not url or "wp-content/uploads" not in url:
        return url
    filename = os.path.basename(urlparse(url).path)
    dest = IMAGES_DIR / filename
    try:
        subprocess.run(
            ["curl", "-sL", url, "-o", str(dest)],
            check=True,
            capture_output=True,
        )
        return f"/images/{filename}"
    except Exception:
        return url


def parse_home_cards(html: str) -> list:
    cards = []
    for m in re.finditer(r"<h5[^>]*>(.*?)</h5>", html, re.I | re.S):
        title_html = m.group(1)
        link_m = re.search(r'href="([^"]+)"', title_html)
        title = decode_html(title_html)
        start = m.end()
        next_h5 = html.find("<h5", start)
        block = html[start : next_h5 if next_h5 != -1 else start + 800]
        p_m = re.search(r"<p[^>]*>(.*?)</p>", block, re.I | re.S)
        desc = decode_html(p_m.group(1)) if p_m else ""
        url = ""
        if link_m:
            url = link_m.group(1).replace(BASE, "").rstrip("/") or "/"
        else:
            rm = re.search(r'href="([^"]+)"[^>]*>[\s\S]*?Preberi', block, re.I)
            url = rm.group(1).replace(BASE, "").rstrip("/") if rm else "#"
        if url and not url.startswith("/") and url != "#":
            url = "/" + url
        cards.append({"title": title, "url": url or "#", "description": desc, "image": None})
    return cards


def export_items(items: list, item_type: str, out_dir: Path) -> list:
    exported = []
    for item in items:
        featured = fetch_featured_image(item.get("featured_media", 0))
        if featured:
            featured = download_image(featured)

        data = {
            "id": item["id"],
            "slug": item["slug"],
            "path": link_to_path(item["link"]),
            "title": decode_html(item["title"]["rendered"]),
            "html": item["content"]["rendered"],
            "excerpt": decode_html(item.get("excerpt", {}).get("rendered", "")),
            "parent": item.get("parent", 0),
            "featuredImage": featured,
            "date": item.get("date", ""),
            "modified": item.get("modified", ""),
            "type": item_type,
        }
        out_dir.mkdir(parents=True, exist_ok=True)
        (out_dir / f"{item['slug']}.json").write_text(
            json.dumps(data, ensure_ascii=False, indent=2), encoding="utf-8"
        )
        exported.append(data)
    return exported


def enrich_cards(cards: list, pages: list, posts: list) -> list:
    by_path = {}
    for item in pages + posts:
        key = item["path"].rstrip("/") or "/"
        by_path[key] = item
    enriched = []
    for card in cards:
        key = card["url"].rstrip("/") or "/"
        match = by_path.get(key)
        enriched.append({**card, "image": (match or {}).get("featuredImage")})
    return enriched


def main():
    print("Exporting via curl...")
    PAGES_DIR.mkdir(parents=True, exist_ok=True)
    POSTS_DIR.mkdir(parents=True, exist_ok=True)
    IMAGES_DIR.mkdir(parents=True, exist_ok=True)

    pages = fetch_all(f"{API}/pages")
    posts = fetch_all(f"{API}/posts")
    print(f"Found {len(pages)} pages, {len(posts)} posts")

    exported_pages = export_items(pages, "page", PAGES_DIR)
    exported_posts = export_items(posts, "post", POSTS_DIR)

    home = next((p for p in exported_pages if p["slug"] == "home"), None)
    cards = enrich_cards(parse_home_cards(home["html"]) if home else [], exported_pages, exported_posts)

    (CONTENT / "home-cards.json").write_text(json.dumps(cards, ensure_ascii=False, indent=2), encoding="utf-8")
    (CONTENT / "navigation.json").write_text(json.dumps(NAVIGATION, ensure_ascii=False, indent=2), encoding="utf-8")

    manifest = {
        "pages": [{"slug": p["slug"], "path": p["path"], "title": p["title"]} for p in exported_pages],
        "posts": [{"slug": p["slug"], "path": p["path"], "title": p["title"]} for p in exported_posts],
        "exportedAt": datetime.now(timezone.utc).isoformat(),
    }
    (CONTENT / "manifest.json").write_text(json.dumps(manifest, ensure_ascii=False, indent=2), encoding="utf-8")
    print(f"Exported {len(cards)} homepage cards. Done.")


if __name__ == "__main__":
    main()
