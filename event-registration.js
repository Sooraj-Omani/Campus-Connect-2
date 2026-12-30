/* Page 8 – Event Registration Page | Assigned to: Sadia Abrar
   Registrations are saved in this browser's localStorage for demonstration. */
document.addEventListener("DOMContentLoaded", () => {
  const form = $("#event-reg-form");
  const select = form.elements.eventId;
  const summary = $("#event-summary");
  const alertBox = $("#reg-alert");
  const upcoming = DataAPI.events().filter(isUpcoming).sort((a, b) => a.date.localeCompare(b.date));

  select.innerHTML = `<option value="">— Select an event —</option>` + upcoming.map(e => {
    const left = e.capacity - DataAPI.seatsTaken(e.id);
    return `<option value="${e.id}" ${left <= 0 ? "disabled" : ""}>${escapeHTML(e.title)} (${formatDate(e.date)})${left <= 0 ? " – FULL" : ""}</option>`;
  }).join("");

  const pre = getParam("id");
  if (pre && upcoming.some(e => e.id === pre)) select.value = pre;
  prefillFromSession(form);

  function showSummary() {
    const ev = DataAPI.event(select.value);
    if (!ev) {
      summary.innerHTML = `<p class="text-muted mb-0">Choose an event to see its date, venue and available seats.</p>`;
      return;
    }
    const left = ev.capacity - DataAPI.seatsTaken(ev.id);
    summary.innerHTML = `
      <span class="eyebrow">${escapeHTML(ev.category)}</span>
      <h3>${escapeHTML(ev.title)}</h3>
      <ul class="info-list">
        <li><span>Date</span><span>${formatDate(ev.date)}</span></li>
        <li><span>Time</span><span>${formatTime(ev.time)}</span></li>
        <li><span>Venue</span><span>${escapeHTML(ev.venue)}</span></li>
        <li><span>Seats left</span><span>${left}</span></li>
      </ul>
      <a class="small" href="event-details.html?id=${ev.id}">View full event details</a>`;
  }
  select.addEventListener("change", showSummary);
  showSummary();

  setupForm(form, {
    eventId: [Validators.required("Please select an event.")],
    name: [Validators.required("Enter your full name."), Validators.name()],
    studentId: [Validators.required("Enter your student ID."), Validators.studentId(),
      (v, f) => DataAPI.eventRegs().some(r => r.eventId === f.elements.eventId.value &&
        r.studentId === v.trim().toUpperCase() && r.status !== "Cancelled")
        ? "This student ID is already registered for the selected event." : ""],
    email: [Validators.required("Enter your email address."), Validators.email()],
    phone: [Validators.phone()],
    department: [Validators.required("Select your department.")],
    notes: [Validators.maxLength(300)],
    agree: [Validators.checked("Please confirm you will attend or cancel in advance.")]
  }, (data) => {
    const ev = DataAPI.event(data.eventId);
    if (ev.capacity - DataAPI.seatsTaken(ev.id) <= 0) {
      showAlert(alertBox, "error", "Sorry, this event has just become full.");
      return;
    }
    const regs = DataAPI.eventRegs();
    const ref = "EVT-" + Math.random().toString(36).slice(2, 8).toUpperCase();
    regs.push({
      id: uid("r"), ref, eventId: ev.id, name: data.name, studentId: data.studentId.toUpperCase(),
      email: data.email, phone: data.phone, department: data.department, notes: data.notes,
      createdAt: Date.now(), status: "Confirmed"
    });
    DataAPI.saveEventRegs(regs);
    form.hidden = true;
    $("#reg-success").hidden = false;
    $("#reg-success").innerHTML = `
      <div class="alert success" tabindex="-1" id="success-msg">
        <strong>Registration confirmed!</strong> ${escapeHTML(data.name)}, you are registered for
        <strong>${escapeHTML(ev.title)}</strong> on ${formatDate(ev.date)} at ${formatTime(ev.time)}.
      </div>
      <ul class="info-list mb-1">
        <li><span>Reference number</span><span>${ref}</span></li>
        <li><span>Venue</span><span>${escapeHTML(ev.venue)}</span></li>
        <li><span>Student ID</span><span>${escapeHTML(data.studentId.toUpperCase())}</span></li>
      </ul>
      <p class="small text-muted">This confirmation is stored in this browser only (demo). No email has been sent.</p>
      <div class="btn-row">
        <a class="btn btn-primary" href="my-dashboard.html">View My Registrations</a>
        <a class="btn btn-secondary" href="upcoming-events.html">Browse more events</a>
        <a class="btn btn-secondary" href="event-registration.html">Register for another event</a>
      </div>`;
    $("#success-msg").focus();
    showSummary();
    toast("Registration saved.", "success");
  });

  form.addEventListener("reset", () => setTimeout(showSummary));
});
