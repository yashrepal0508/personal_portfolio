"""Turn a blog page into a ready-to-send X post.

On your computer:   python3 .github/x_post.py blog/tokenization.html
On GitHub:          .github/workflows/x-post.yml runs it for each new file in blog/
                    and the result arrives as an issue.

The text comes from <meta name="x-post" content="..."> in the page, and the link from og:url.
"""
import os
import re
import subprocess
import sys
import time
import urllib.error
import urllib.request
from html.parser import HTMLParser
from urllib.parse import quote

LIMIT = 280
LINK_LENGTH = 23  # X counts every link as 23 characters


class Meta(HTMLParser):
    def __init__(self):
        super().__init__()
        self.tags = {}

    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if tag == 'meta' and a.get('content'):
            self.tags.setdefault(a.get('name') or a.get('property'), a['content'])


def x_length(text):
    """X counts most letters as 1, and emoji and some scripts (such as Chinese) as 2."""
    single = ((0, 4351), (8192, 8205), (8208, 8223), (8242, 8247))
    return sum(1 if any(lo <= ord(c) <= hi for lo, hi in single) else 2 for c in text)


def draft(path):
    with open(path, encoding='utf-8') as f:
        page = Meta()
        page.feed(f.read())
    url = page.tags['og:url']
    title = page.tags['og:title'].removesuffix(' — Yash Repal')
    text = page.tags.get('x-post', title).strip()
    post = f'{text}\n{url}'
    return {
        'title': title,
        'url': url,
        'post': post,
        'length': x_length(text) + 1 + LINK_LENGTH,
        'link': 'https://x.com/intent/post?text=' + quote(post, safe=''),
    }


def git(*args):
    return subprocess.run(['git', *args], capture_output=True, text=True, check=True).stdout


def new_pages():
    """Blog posts added by this push. Edited, moved or renamed posts don't count."""
    before = os.environ.get('BEFORE', '')
    if not before.strip('0') or subprocess.run(['git', 'cat-file', '-e', before], capture_output=True).returncode:
        before = 'HEAD~1'
    added = git('diff', '--name-only', '--diff-filter=A', '-M', before, 'HEAD').splitlines()
    return [p for p in added if re.fullmatch(r'blog/[^/]+\.html', p) and p != 'blog/index.html']


def is_live(url, tries=30, wait=20):
    """Wait for Vercel to finish deploying, so the link works when it is posted."""
    for n in range(tries):
        try:
            with urllib.request.urlopen(url, timeout=20) as r:
                if r.status == 200:
                    return True
        except (urllib.error.URLError, TimeoutError):
            pass
        if n < tries - 1:
            time.sleep(wait)
    return False


def open_issue(d):
    notes = [f"**[Open this post in X]({d['link']})**, check it, and press Post. Then close this issue."]
    if d['length'] > LIMIT:
        notes.append(f"⚠️ Too long: {d['length']} of {LIMIT} characters. Shorten it in X before posting.")
    if not is_live(d['url']):
        notes.append(f"⚠️ {d['url']} wasn't live yet when this was made. Check that it opens before posting.")
    body = '\n\n'.join(notes) + f"\n\n~~~text\n{d['post']}\n~~~\n\n{d['length']} of {LIMIT} characters"
    subprocess.run(['gh', 'issue', 'create', '--title', f"Post on X: {d['title']}", '--body', body,
                    '--assignee', os.environ['OWNER']], check=True)


def main():
    on_github = os.environ.get('GITHUB_ACTIONS') == 'true'
    pages = sys.argv[1:] or [p for p in [os.environ.get('PAGE')] if p] or new_pages()
    if not pages:
        print('No new blog posts.')
    for path in pages:
        d = draft(path)
        if on_github:
            open_issue(d)
        else:
            print(f"{d['post']}\n\n{d['length']} of {LIMIT} characters\n\n{d['link']}\n")


if __name__ == '__main__':
    main()
