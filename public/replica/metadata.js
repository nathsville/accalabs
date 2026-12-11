// The shipped project module creates its own canonical/social URLs on startup.
// Keep those on this deployment as well, without changing visible page content.
document.addEventListener("DOMContentLoaded", () => {
  const source = "https://sbwebdesign.ch";
  for (const node of document.head.querySelectorAll('link[rel="canonical"], meta[property="og:url"]')) {
    const attribute = node.tagName === "LINK" ? "href" : "content";
    const value = node.getAttribute(attribute) || "";
    if (value.startsWith(`${source}/`)) {
      node.setAttribute(attribute, value.replace(source, window.location.origin));
    }
  }
});
