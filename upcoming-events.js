/* Page 6 – Upcoming Events Page | Assigned to: Sadia Abrar */
document.addEventListener("DOMContentLoaded", () => {
  const all = DataAPI.events();
  const form = $("#event-filters");
  const grid = $("#events-grid");
  const count = $("#events-count");

  const cats = [...new Set(all.map(e => e.category))].sort();
  form.elements.category.innerHTML = `<option value="">All categories</option>` +
    cats.map(c => `<option>${escapeHTML(c)}</option>`).join("");

  // Allow links such as upcoming-events.html?category=Sports or ?q=python
  if (getParam("category")) form.elements.category.value = getParam("category");
  if (getParam("q")) form.elements.q.value = getParam("q");

  const sorters = {
    "date-asc": (a, b) => a.date.localeCompare(b.date) || a.time.localeCompare(b.time),
    "date-desc": (a, b) => b.date.localeCompare(a.date),
    "title": (a, b) => a.title.localeCompare(b.title),
    "seats": (a, b) => (b.capacity - DataAPI.seatsTaken(b.id)) - (a.capacity - DataAPI.seatsTaken(a.id))
  };

  function render() {
    const q = form.elements.q.value.trim().toLowerCase();
    const cat = form.elements.category.value;
    const showPast = form.elements.past.checked;
    const list = all
      .filter(e => showPast || isUpcoming(e))
      .filter(e => !cat || e.category === cat)
      .filter(e => !q || (e.title + " " + e.venue + " " + e.organizer + " " + e.category).toLowerCase().includes(q))
      .sort(sorters[form.elements.sort.value]);
    count.textContent = `${list.length} event${list.length === 1 ? "" : "s"} found`;
    grid.innerHTML = list.length ? list.map(eventCard).join("")
      : `<div class="empty-state" style="grid-column:1/-1"><div class="big">📭</div>
         <p>No events match your search. Try another keyword or category.</p></div>`;
  }

  form.addEventListener("input", render);
  form.addEventListener("change", render);
  form.addEventListener("submit", e => e.preventDefault());
  form.addEventListener("reset", () => setTimeout(render));
  render();
});
