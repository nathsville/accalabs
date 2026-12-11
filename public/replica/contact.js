/* Local contact transport; the reference's visual interactions stay intact. */
document.addEventListener("submit", async (event) => {
  const form = event.target;
  if (!(form instanceof HTMLFormElement) || !form.matches(".ask__form")) return;
  event.preventDefault();
  event.stopImmediatePropagation();

  const hint = document.querySelector(".ask__hint");
  const button = form.querySelector('button[type="submit"]');
  const fields = Object.fromEntries(new FormData(form));
  const required = [...form.querySelectorAll(".slot[data-required]")];
  let firstInvalid;
  for (const slot of required) {
    const input = slot.querySelector("input");
    const invalid = !input.value.trim() || !input.checkValidity();
    slot.classList.toggle("is-wrong", invalid);
    if (invalid && !firstInvalid) firstInvalid = input;
  }
  hint.setAttribute("role", "status");
  hint.setAttribute("aria-live", "polite");
  if (firstInvalid) {
    hint.textContent = "Please enter your name and a valid email address.";
    firstInvalid.focus();
    return;
  }
  if (button.disabled) return;
  button.disabled = true;
  form.setAttribute("aria-busy", "true");
  hint.textContent = "Sending…";
  try {
    const response = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(fields),
      signal: AbortSignal.timeout(15000),
    });
    const result = await response.json();
    if (!response.ok || !result.ok) throw new Error(result.error || "Your message could not be sent.");
    try {
      sessionStorage.setItem("accalabs:sent", JSON.stringify({ name: fields.name, viaMail: false }));
    } catch {
      // Storage may be disabled; the generic thank-you view still works.
    }
    window.location.assign("/danke");
  } catch (error) {
    hint.textContent = error.name === "TimeoutError"
      ? "The request timed out. Please try again."
      : error.message || "Your message could not be sent. Please try again.";
    button.disabled = false;
    form.removeAttribute("aria-busy");
  }
}, true);
