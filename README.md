# Yash Repal — Personal Portfolio

Personal portfolio and blog of Yash Repal, Senior Software Engineer working on GenAI and agentic systems.

Live at [yashrepal.vercel.app](https://yashrepal.vercel.app/).

## Tech

Plain HTML, CSS and JavaScript, with no framework and no build step. Edit a file, refresh the page.

| File | What it holds |
| --- | --- |
| `index.html` | Home page |
| `Blog.html` | List of posts, with topic filters |
| `Article-*.html` | One file per blog post |
| `styles.css` | Shared design: colours, type, layout, home page |
| `blog.css` | Extra styles for the blog list and articles |
| `site.js` | Mobile menu, topic picker, scroll effects, blog filter, copy link |
| `assets/avatar.svg` | Character face used in the menu and on articles |
| `assets/share.png` | Preview image shown when a link is shared (1200 × 630) |

Colours, sizes and spacing are variables at the top of `styles.css`. Animations turn off for visitors who ask their device for reduced motion.

## Preview locally

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000.

## Add a blog post

1. **Copy the article.** Duplicate `Article-RAG-Pipelines.html` and name it `Article-Your-Topic.html`.
2. **Update the top of the file.** In `<head>`, change `<title>`, `description`, `og:title`, `og:description` and `og:url`.
3. **Update the heading.** In `<header class="article-head">`, change the topic, title, date and reading time.
4. **Write the post** inside `<article class="prose">`. Give every `<h2>` an `id`, for example `<h2 id="setup">Setup</h2>`.
5. **Update the "On this page" list** (`<details class="toc">`) so each link matches an `<h2>` id: `<a href="#setup">Setup</a>`.
6. **Update "Share on X"** near the bottom with the new title.
7. **Add it to `Blog.html`**, above the other posts. If the post is listed there as "Coming soon", replace that entry:

   ```html
   <a class="post" data-tags="Agents" href="Article-Your-Topic.html" data-reveal>
     <span class="meta">Jan 2027</span>
     <div><h3>Post title</h3><p class="excerpt">One or two sentences about it.</p></div>
     <span class="meta">Agents</span>
   </a>
   ```

   `data-tags` controls the filter buttons: `RAG`, `Agents`, `LLMs` or `Cloud`. For more than one, separate them with a comma and no space: `RAG,Agents`.
8. **Add it to the home page**, in the `post-list` in `index.html`:

   ```html
   <a class="post" href="Article-Your-Topic.html" data-reveal><span class="meta">Jan 2027</span><h3>Post title</h3><span class="meta">Agents</span></a>
   ```

## Contact

- Email: yashrepal0508@gmail.com
- GitHub: [yashrepal0508](https://github.com/yashrepal0508)
- LinkedIn: [yash-repal](https://www.linkedin.com/in/yash-repal-bb035220a/)
