/* Page 13 – Announcements Page | Assigned to: Sooraj Omani */
document.addEventListener("DOMContentLoaded", () => {
  const list = $("#ann-list");
  const chips = $("#ann-chips");
  const search = $("#ann-search");
  const sort = $("#ann-sort");
  const unreadEl = $("#unread-count");
  let active = "All";

  const all = () => DataAPI.announcements();
  const readIds = () => Store.get("read_announcements", []);

  const cats = ["All", ...new Set(all().map(a => a.category))];
  chips.innerHTML = cats.map(c => `<button type="button" class="chip" data-cat="${c}" aria-pressed="${c === "All"}">${c}</button>`).join("");

  function render() {
    const q = search.value.trim().toLowerCase();
    const read = readIds();
    let items = all().filter(a => (active === "All" || a.category === active) &&
      (!q || (a.title + " " + a.body).toLowerCase().includes(q)));
    items.sort((a, b) => (b.pinned - a.pinned) ||
      (sort.value === "oldest" ? a.date.localeCompare(b.date) : b.date.localeCompare(a.date)));
    const unread = all().filter(a => !read.includes(a.id)).length;
    unreadEl.textContent = unread ? `${unread} unread` : "All caught up";
    unreadEl.className = "badge " + (unread ? "" : "success");

    list.innerHTML = items.length ? items.map(a => `
      <article class="announcement ${a.category.toLowerCase()} ${a.pinned ? "pinned" : ""}" data-id="${a.id}">
        <div class="top">
          <div>
            <span class="badge neutral">${escapeHTML(a.category)}</span>
            ${a.pinned ? `<span class="badge warning">📌 Pinned</span>` : ""}
            ${read.includes(a.id) ? "" : `<span class="badge">New</span>`}
          </div>
          <time datetime="${a.date}">${formatDate(a.date)}</time>
        </div>
        <h3>${escapeHTML(a.title)}</h3>
        <p>${escapeHTML(a.body)}</p>
        <div class="btn-row mt-0">
          ${a.link ? `<a class="btn btn-secondary btn-sm" href="${escapeHTML(a.link.href)}">${escapeHTML(a.link.text)} →</a>` : ""}
          ${read.includes(a.id) ? "" : `<button type="button" class="btn btn-sm btn-secondary mark-read">Mark as read</button>`}
        </div>
      </article>`).join("")
      : `<div class="empty-state"><div class="big">📭</div><p>No announcements found.</p></div>`;
  }

  list.addEventListener("click", e => {
    const btn = e.target.closest(".mark-read");
    if (!btn) return;
    const id = btn.closest(".announcement").dataset.id;
    Store.set("read_announcements", [...new Set([...readIds(), id])]);
    render();
  });
  $("#mark-all").addEventListener("click", () => {
    Store.set("read_announcements", all().map(a => a.id));
    render();
    toast("All announcements marked as read.");
  });
  chips.addEventListener("click", e => {
    const chip = e.target.closest(".chip");
    if (!chip) return;
    active = chip.dataset.cat;
    $$(".chip", chips).forEach(c => c.setAttribute("aria-pressed", String(c === chip)));
    render();
  });
  search.addEventListener("input", render);
  sort.addEventListener("change", render);
  render();
});
