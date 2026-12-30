/* Page 17 – FAQ | Shared page (all members contribute questions) */
document.addEventListener("DOMContentLoaded", () => {
  const items = $$(".faq-item");
  const search = $("#faq-search");
  const status = $("#faq-status");

  items.forEach((item, i) => {
    const btn = $(".faq-q", item);
    const ans = $(".faq-a", item);
    btn.id = "faq-q-" + i;
    ans.id = "faq-a-" + i;
    btn.setAttribute("aria-controls", ans.id);
    ans.setAttribute("role", "region");
    ans.setAttribute("aria-labelledby", btn.id);
    btn.addEventListener("click", () => toggle(item));
  });

  function toggle(item, force) {
    const btn = $(".faq-q", item);
    const open = force ?? btn.getAttribute("aria-expanded") !== "true";
    btn.setAttribute("aria-expanded", String(open));
    $(".faq-a", item).hidden = !open;
  }

  $("#expand-all").addEventListener("click", () => items.forEach(i => !i.hidden && toggle(i, true)));
  $("#collapse-all").addEventListener("click", () => items.forEach(i => toggle(i, false)));

  search.addEventListener("input", () => {
    const q = search.value.trim().toLowerCase();
    let shown = 0;
    items.forEach(item => {
      const match = !q || item.textContent.toLowerCase().includes(q);
      item.hidden = !match;
      if (match) shown++;
      toggle(item, !!q && match);
    });
    $$(".faq-group").forEach(g => (g.hidden = !$$(".faq-item", g).some(i => !i.hidden)));
    status.textContent = q ? `${shown} question${shown === 1 ? "" : "s"} match “${search.value}”` : "";
    $("#faq-empty").hidden = shown > 0;
  });

  // Open a question directly from a link such as faq.html#registration
  if (location.hash) {
    const target = document.querySelector(location.hash);
    if (target && target.classList.contains("faq-item")) { toggle(target, true); target.scrollIntoView(); }
  }
});
