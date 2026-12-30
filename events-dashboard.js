/* Page 5 – Events Dashboard | Assigned to: Sadia Abrar */
document.addEventListener("DOMContentLoaded", () => {
  const all = DataAPI.events();
  const upcoming = all.filter(isUpcoming).sort((a, b) => a.date.localeCompare(b.date));
  const form = $("#dash-filters");
  const grid = $("#dash-results");
  const count = $("#dash-count");

  // Summary cards
  $("#sum-upcoming").textContent = upcoming.length;
  $("#sum-month").textContent = upcoming.filter(e => daysUntil(e.date) <= 30).length;
  $("#sum-seats").textContent = upcoming.reduce((t, e) => t + Math.max(e.capacity - DataAPI.seatsTaken(e.id), 0), 0);
  const s = DataAPI.session();
  const mine = DataAPI.eventRegs().filter(r => r.status !== "Cancelled" && (!s || r.studentId === s.studentId));
  $("#sum-mine").textContent = mine.length;

  // Next event countdown
  const next = upcoming[0];
  if (next) {
    const n = daysUntil(next.date);
    $("#next-event").innerHTML = `
      <span class="eyebrow">Next event</span>
      <h3><a href="event-details.html?id=${next.id}">${escapeHTML(next.title)}</a></h3>
      <p class="mb-0">${formatDate(next.date, true)} at ${formatTime(next.time)} · ${escapeHTML(next.venue)}</p>
      <p class="mt-1 mb-0"><span class="badge">${n === 0 ? "Today" : n === 1 ? "Tomorrow" : n + " days to go"}</span></p>`;
  }

  // Category tiles
  const cats = [...new Set(all.map(e => e.category))].sort();
  $("#cat-tiles").innerHTML = cats.map(c => {
    const n = upcoming.filter(e => e.category === c).length;
    return `<button type="button" class="chip" data-cat="${escapeHTML(c)}" aria-pressed="false">${escapeHTML(c)} (${n})</button>`;
  }).join("");
  form.elements.category.innerHTML = `<option value="">All categories</option>` +
    cats.map(c => `<option>${escapeHTML(c)}</option>`).join("");

  function render() {
    const q = form.elements.q.value.trim().toLowerCase();
    const cat = form.elements.category.value;
    const range = form.elements.range.value;
    const list = upcoming.filter(e => {
      const text = (e.title + " " + e.venue + " " + e.organizer + " " + e.description).toLowerCase();
      const d = daysUntil(e.date);
      const inRange = range === "all" || (range === "7" && d <= 7) || (range === "30" && d <= 30) || (range === "90" && d <= 90);
      return (!q || text.includes(q)) && (!cat || e.category === cat) && inRange;
    });
    $$("#cat-tiles .chip").forEach(ch => ch.setAttribute("aria-pressed", String(ch.dataset.cat === cat)));
    count.textContent = `Showing ${list.length} of ${upcoming.length} upcoming events`;
    grid.innerHTML = list.length ? list.map(eventCard).join("")
      : `<div class="empty-state" style="grid-column:1/-1"><div class="big">🔍</div><p>No events match your filters.</p>
         <button type="button" class="btn btn-secondary btn-sm" id="empty-reset">Reset filters</button></div>`;
    const er = $("#empty-reset");
    if (er) er.addEventListener("click", () => { form.reset(); render(); });
  }

  form.addEventListener("input", render);
  form.addEventListener("submit", e => e.preventDefault());
  form.addEventListener("reset", () => setTimeout(render));
  $("#cat-tiles").addEventListener("click", e => {
    const chip = e.target.closest(".chip");
    if (!chip) return;
    form.elements.category.value = form.elements.category.value === chip.dataset.cat ? "" : chip.dataset.cat;
    render();
  });
  render();
});
