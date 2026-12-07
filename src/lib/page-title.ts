/** Default tab title, matching the <title> in index.html. */
const SITE_TITLE = 'TESSERA — A pixel-wise earth observation foundation model';

/**
 * Set the browser tab title for a page rendered by the client-side router.
 * Returns a cleanup that restores the previous title (or the site default, if
 * the page was first served from GitHub Pages' 404.html fallback), for use as
 * the return value of a Svelte $effect.
 */
export function setPageTitle(title: string): () => void {
  const previous = document.title;
  document.title = title;
  return () => {
    document.title = previous.startsWith('Page not found') ? SITE_TITLE : previous;
  };
}
