import re
import sys
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urlsplit


class Directory(HTMLParser):
    def __init__(self):
        super().__init__()
        self.cards = []
        self.badges = []
        self.badge = None
        self.href = None
        self.text = []
        self.card = False

    def handle_starttag(self, tag, attrs):
        if tag == "a":
            self.href = dict(attrs).get("href", "")
            self.card = False
            self.text = []
        if tag == "h3" and self.href is not None:
            self.card = True
        if tag == "span":
            self.badge = []

    def handle_data(self, data):
        if self.href is not None:
            self.text.append(data)
        if self.badge is not None:
            self.badge.append(data)

    def handle_endtag(self, tag):
        if tag == "a":
            if self.card:
                self.cards.append((self.href, "".join(self.text)))
            self.href = None
        if tag == "span" and self.badge is not None:
            match = re.fullmatch(r"(\d+) projects", "".join(self.badge).strip())
            if match:
                self.badges.append(int(match[1]))
            self.badge = None


page = Directory()
page.feed(Path(sys.argv[1]).read_text())
errors = []
if not page.cards or page.badges != [len(page.cards)]:
    errors.append(f"Project count mismatch. Badge {page.badges}, cards {len(page.cards)}")
for href, text in page.cards:
    url = urlsplit(href)
    if not url.hostname:
        continue
    label = "View repository" if url.hostname == "github.com" else "Visit site"
    if not text.strip().endswith(label + " ↗"):
        errors.append(f"{href} should say {label}")
if errors:
    sys.exit("\n".join(errors))
print(f"{len(page.cards)} projects. Badge and external link labels match the cards.")
