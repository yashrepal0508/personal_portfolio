# Yash Repal — Personal Portfolio

Personal portfolio and blog of Yash Repal, Senior Software Engineer working on GenAI and agentic systems.

Live at [yashrepal.vercel.app](https://yashrepal.vercel.app/).

## Tech

Plain HTML, CSS and JavaScript, with no framework and no build step. Edit a file, refresh the page.

| File | What it holds |
| --- | --- |
| `index.html` | Home page |
| `blog/index.html` | List of posts, with topic filters |
| `blog/*.html` | One file per blog post, so `blog/tokenization.html` is at `/blog/tokenization` |
| `styles.css` | Shared design: colours, type, layout, home page |
| `blog.css` | Extra styles for the blog list and articles |
| `site.js` | Mobile menu, topic picker, scroll effects, blog filter, copy link |
| `vercel.json` | Serves pages without `.html` in the address, and redirects old addresses |
| `assets/avatar.svg` | Character face used in the menu and on articles |
| `assets/share.png` | Preview image shown when a link is shared (1200 × 630). A post can have its own, such as `share-tokenization.png` |
| `.github/` | Drafts an X post when a new blog post is pushed |

Colours, sizes and spacing are variables at the top of `styles.css`. Animations turn off for visitors who ask their device for reduced motion.

## Preview locally

```bash
npx serve -l 8000
```

Then open http://localhost:8000. This needs Node.js. Python's `http.server` won't open the links between pages, because they leave out `.html`.

## Add a blog post

1. **Copy the article.** Duplicate `blog/tokenization.html` and name it `blog/your-topic.html`, in lowercase with hyphens.
2. **Update the top of the file.** In `<head>`, change `<title>`, `description`, `og:title`, `og:description` and `og:url`. Leave `.html` out of `og:url` and every link, and start links with `/`. For `og:image`, use the post's own image or `assets/share.png`, and update or remove `og:image:alt`.
   Write the X post in `<meta name="x-post">`, without the link.
3. **Update the heading.** In `<header class="article-head">`, change the topic, title, date and reading time.
4. **Write the post** inside `<article class="prose">`. Give every `<h2>` an `id`, for example `<h2 id="setup">Setup</h2>`.
5. **Update the "On this page" list** (`<details class="toc">`) so each link matches an `<h2>` id: `<a href="#setup">Setup</a>`.
6. **Update "Share on X"** near the bottom with the new title and address.
7. **Add it to `blog/index.html`**, above the other posts. If the post is listed there as "Coming soon", replace that entry:

   ```html
   <a class="post" data-tags="Agents" href="/blog/your-topic" data-reveal>
     <span class="meta">Jan 2027</span>
     <div><h3>Post title</h3><p class="excerpt">One or two sentences about it.</p></div>
     <span class="meta">Agents</span>
   </a>
   ```

   `data-tags` controls the filter buttons: `RAG`, `Agents`, `LLMs` or `Cloud`. For more than one, separate them with a comma and no space: `RAG,Agents`.
8. **Add it to the home page**, in the `post-list` in `index.html`:

   ```html
   <a class="post" href="/blog/your-topic" data-reveal><span class="meta">Jan 2027</span><h3>Post title</h3><span class="meta">Agents</span></a>
   ```

## Post it on X

Push a new file in `blog/` and GitHub opens an issue with the X post ready to send. Click the link in it, check the post, and press Post. Editing or renaming a post doesn't create an issue.

To see the post before pushing:

```bash
python3 .github/x_post.py blog/your-topic.html
```

To make one for an older post, open **Actions → Draft X post → Run workflow** on GitHub and enter the file name.

## Contact

- Email: yashrepal0508@gmail.com
- GitHub: [yashrepal0508](https://github.com/yashrepal0508)
- LinkedIn: [yash-repal](https://www.linkedin.com/in/yash-repal-bb035220a/)
