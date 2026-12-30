/* Page 18 – Feedback Page | Shared page
   Feedback is stored in this browser's localStorage for demonstration. */
document.addEventListener("DOMContentLoaded", () => {
  const form = $("#feedback-form");
  const alertBox = $("#fb-alert");
  const ratingText = $("#rating-text");
  const words = { 1: "Very poor", 2: "Poor", 3: "Average", 4: "Good", 5: "Excellent" };

  $$("input[name='rating']", form).forEach(r =>
    r.addEventListener("change", () => (ratingText.textContent = words[r.value])));

  setupForm(form, {
    rating: [Validators.radio("Please choose a rating from 1 to 5 stars.")],
    category: [Validators.required("Choose a feedback category.")],
    comments: [Validators.required("Please write your comments."), Validators.minLength(10, "Please write at least 10 characters."), Validators.maxLength(500)],
    name: [v => (v && v.trim().length < 2 ? "Name must be at least 2 characters." : "")],
    email: [Validators.email()]
  }, (data) => {
    const list = DataAPI.feedback();
    list.push({ id: uid("f"), rating: Number(data.rating), category: data.category, comments: data.comments,
      name: data.anonymous ? "" : data.name, email: data.anonymous ? "" : data.email,
      recommend: data.recommend || "", createdAt: Date.now() });
    DataAPI.saveFeedback(list);
    showAlert(alertBox, "success", `<strong>Thank you for your feedback!</strong> You rated the portal
      ${data.rating}/5 (${words[data.rating]}). Your response helps us improve Campus Connect.`);
    form.reset();
    ratingText.textContent = "";
    renderSummary();
  });

  // Hide name/email when "submit anonymously" is ticked
  form.elements.anonymous.addEventListener("change", e => {
    $("#identity-fields").hidden = e.target.checked;
    if (e.target.checked) { form.elements.name.value = ""; form.elements.email.value = ""; }
  });
  form.addEventListener("reset", () => setTimeout(() => ($("#identity-fields").hidden = false)));

  function renderSummary() {
    const fb = DataAPI.feedback();
    const box = $("#fb-summary");
    if (!fb.length) {
      box.innerHTML = `<p class="text-muted mb-0">No feedback has been submitted in this browser yet. Be the first!</p>`;
      return;
    }
    const avg = fb.reduce((t, f) => t + f.rating, 0) / fb.length;
    const dist = [5, 4, 3, 2, 1].map(n => {
      const c = fb.filter(f => f.rating === n).length;
      return `<li><span>${n} ★</span><span style="flex:1;margin:0 .6rem" class="progress"><span style="width:${(c / fb.length) * 100}%;background:#f2b705"></span></span><span>${c}</span></li>`;
    }).join("");
    box.innerHTML = `
      <p class="mb-1"><span style="font-size:2rem;font-weight:700">${avg.toFixed(1)}</span> / 5 from ${fb.length} response${fb.length === 1 ? "" : "s"}</p>
      <ul class="info-list" style="--x:0">${dist.replace(/<li>/g, '<li style="align-items:center">')}</ul>
      <h3 class="mt-1">Recent comments</h3>
      ${fb.slice(-3).reverse().map(f => `<blockquote class="small" style="margin:0 0 .8rem;border-left:3px solid var(--line);padding-left:.7rem">
        ${"★".repeat(f.rating)} · ${escapeHTML(f.category)}<br>“${escapeHTML(f.comments)}” — ${escapeHTML(f.name || "Anonymous")}</blockquote>`).join("")}`;
  }
  renderSummary();
});
