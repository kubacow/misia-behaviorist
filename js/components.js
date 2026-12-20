// Replaces each <div data-component="name"> with components/name.html.
const componentsUrl = new URL("../components/", document.currentScript.src);

document.querySelectorAll("[data-component]").forEach(async (slot) => {
  const url = new URL(`${slot.dataset.component}.html`, componentsUrl);
  try {
    const response = await fetch(url);
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const template = document.createElement("template");
    template.innerHTML = await response.text();
    markCurrentPage(template.content);
    slot.replaceWith(template.content);
  } catch (error) {
    console.error(`Could not load ${url}`, error);
  }
});

// Lets the stylesheet underline the nav link of the page being viewed.
function markCurrentPage(root) {
  const pageName = (path) => path.split("/").pop().replace(/\.html$/, "");
  const current = pageName(location.pathname);
  root.querySelectorAll("a[href]").forEach((link) => {
    if (pageName(link.getAttribute("href")) === current) {
      link.setAttribute("aria-current", "page");
    }
  });
}
