/**
 * Shows the latest blog posts on any page, where the script tag is placed:
 *
 *   <script async src="https://abir-tx.github.io/embed/latest-posts.js"
 *           data-limit="3" data-tag="linux"></script>
 *
 * data-limit: number of posts, 1 to 20 (default 5). data-tag: only posts with this tag.
 * The list sits in a shadow root, so its styles and the host page's stay apart.
 * It inherits the page's font and text color.
 */
(() => {
  const script = document.currentScript;
  if (!script) return;

  const limit = Math.min(Math.max(Number.parseInt(script.dataset.limit, 10) || 5, 1), 20);
  const tag = script.dataset.tag?.trim().toLowerCase();

  const css = `
    ul { list-style: none; margin: 0; padding: 0; }
    li { padding: 0.875em 0; border-top: 1px solid color-mix(in srgb, currentColor 18%, transparent); }
    li:first-child { border-top: 0; }
    a { color: inherit; font-weight: 600; text-underline-offset: 0.2em; }
    p { margin: 0.25em 0 0; }
    .meta { font-size: 0.8125em; opacity: 0.75; }
  `;

  function element(name, text, className) {
    const node = document.createElement(name);
    if (text) node.textContent = text;
    if (className) node.className = className;
    return node;
  }

  function item(post) {
    const row = element('li');
    const link = element('a', post.title);
    link.href = post.url;
    const date = new Date(post.publishedAt).toLocaleDateString(undefined, {
      dateStyle: 'medium',
      timeZone: 'UTC',
    });
    row.append(link, element('p', post.summary), element('p', [date, ...post.tags].join(' \u00b7 '), 'meta'));
    return row;
  }

  async function load() {
    const host = element('div');
    script.after(host);
    const root = host.attachShadow({ mode: 'open' });
    root.append(element('style', css));
    try {
      const response = await fetch(new URL('/api/blog.json', script.src));
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const posts = (await response.json())
        .filter((post) => !tag || post.tags.some((value) => value.toLowerCase() === tag))
        .slice(0, limit);
      if (posts.length === 0) return root.append(element('p', 'No posts yet.'));
      const list = element('ul');
      list.append(...posts.map(item));
      root.append(list);
    } catch (error) {
      console.error('latest-posts:', error);
      root.append(element('p', 'Posts could not be loaded.'));
    }
  }

  load();
})();
