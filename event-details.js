/* Page 7 – Event Details Page | Assigned to: Sadia Abrar */
document.addEventListener("DOMContentLoaded", () => {
  const id = getParam("id") || DataAPI.events()[0].id;
  const ev = DataAPI.event(id);
  const root = $("#event-root");

  if (!ev) {
    $("#crumb-title").textContent = "Not found";
    root.innerHTML = `<div class="empty-state"><div class="big">🤔</div><h2>Event not found</h2>
      <p>The event you are looking for may have been removed.</p>
      <a class="btn btn-primary" href="upcoming-events.html">Back to Events</a></div>`;
    return;
  }

  document.title = ev.title + " | Campus Connect";
  $("#crumb-title").textContent = ev.title;
  $("#page-title").textContent = ev.title;
  $("#page-sub").textContent = `${ev.category} · Organised by ${ev.organizer}`;

  const taken = DataAPI.seatsTaken(ev.id);
  const left = Math.max(ev.capacity - taken, 0);
  const pct = Math.min(100, Math.round((taken / ev.capacity) * 100));
  const done = !isUpcoming(ev);
  const s = DataAPI.session();
  const already = s && DataAPI.eventRegs().some(r => r.eventId === ev.id && r.studentId === s.studentId && r.status !== "Cancelled");
  const society = DataAPI.society(ev.societyId);

  let action;
  if (done) action = `<button class="btn btn-primary" disabled>Event completed</button>`;
  else if (already) action = `<a class="btn btn-primary" href="my-dashboard.html">✓ Registered – view in My Dashboard</a>`;
  else if (left === 0) action = `<button class="btn btn-primary" disabled>Registration full</button>`;
  else action = `<a class="btn btn-primary" href="event-registration.html?id=${ev.id}">Register for Event</a>`;

  root.innerHTML = `
    <div class="split">
      <div>
        <div class="card-banner lg ${catClass(ev.category)}">
          <span class="banner-icon" aria-hidden="true">${ev.icon || "📅"}</span>
          <span class="badge on-dark">${done ? "Completed" : relativeDay(ev.date)}</span>
        </div>
        <div class="prose mt-1">
          <h2>About this event</h2>
          <p>${escapeHTML(ev.description)}</p>
          <h2>Requirements</h2>
          <ul>${ev.requirements.map(r => `<li>${escapeHTML(r)}</li>`).join("")}</ul>
          <h2>Organiser</h2>
          <p>${escapeHTML(ev.organizer)}${society ? ` — <a href="society-details.html?id=${society.id}">view society profile</a>` : ""}.</p>
        </div>
        <div class="btn-row">
          ${action}
          <a class="btn btn-secondary" href="upcoming-events.html">← Back to Events</a>
          <button class="btn btn-secondary" type="button" id="share-btn">Copy link</button>
        </div>
      </div>
      <aside>
        <div class="side-card">
          <h3>Event information</h3>
          <ul class="info-list">
            <li><span>Date</span><span>${formatDate(ev.date, true)}</span></li>
            <li><span>Time</span><span>${formatTime(ev.time)}${ev.endTime ? " – " + formatTime(ev.endTime) : ""}</span></li>
            <li><span>Venue</span><span>${escapeHTML(ev.venue)}</span></li>
            <li><span>Category</span><span>${escapeHTML(ev.category)}</span></li>
            <li><span>Capacity</span><span>${ev.capacity} seats</span></li>
          </ul>
        </div>
        <div class="side-card">
          <h3>Seats</h3>
          <div class="progress ${pct >= 100 ? "full" : pct >= 75 ? "high" : ""}" role="progressbar"
               aria-valuenow="${pct}" aria-valuemin="0" aria-valuemax="100" aria-label="Seats filled">
            <span style="width:${pct}%"></span></div>
          <p class="small mt-1 mb-0">${taken} registered · <strong>${left} seats left</strong></p>
          <p class="small text-muted mb-0">Counts include registrations made in this browser only.</p>
        </div>
        <div class="side-card">
          <h3>Contact</h3>
          <p class="small mb-0">Questions? Email <a href="mailto:${escapeHTML(ev.contact)}">${escapeHTML(ev.contact)}</a></p>
        </div>
      </aside>
    </div>`;

  $("#share-btn").addEventListener("click", () => {
    const url = window.location.href;
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(url).then(() => toast("Event link copied.", "success"));
    } else {
      window.prompt("Copy this link:", url);
    }
  });

  // Related events (same category)
  const related = DataAPI.events().filter(e => e.id !== ev.id && e.category === ev.category && isUpcoming(e)).slice(0, 3);
  $("#related").innerHTML = related.length ? related.map(eventCard).join("")
    : `<p class="text-muted">No other upcoming ${escapeHTML(ev.category.toLowerCase())} events.</p>`;
});
