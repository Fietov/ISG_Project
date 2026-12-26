// Email signup -> your FastAPI backend.
//
// THE CONTRACT between frontend and backend (this is what you'll build):
//   POST /api/subscribe
//   body:    {"email": "someone@example.com"}           (JSON)
//   201 ->   {"message": "..."}                          new signup
//   409 ->   {"detail": "..."}                           already on the list
//   422 ->   FastAPI's automatic error for a bad email
//
// The URL is relative ("/api/...") so it works when FastAPI serves this page.

const API_URL = "/api/subscribe";

const form = document.getElementById("signup");
const input = document.getElementById("email");
const msg = document.getElementById("signup-msg");
const button = form.querySelector("button");

function show(text, kind) {
  msg.textContent = text;
  msg.className = `signup__msg ${kind}`;
}

form.addEventListener("submit", async (e) => {
  e.preventDefault(); // stop the browser from reloading the page

  const email = input.value.trim();
  if (!input.checkValidity() || !email) {
    show("That email doesn't look right.", "err");
    return;
  }

  button.disabled = true;
  show("Sending...", "");

  try {
    const res = await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email }),
    });

    if (res.status === 201) {
      show("You're in. Watch your inbox.", "ok");
      form.reset();
    } else if (res.status === 409) {
      show("You're already on the list.", "ok");
    } else if (res.status === 422) {
      show("That email doesn't look right.", "err");
    } else {
      show("Something broke. Try again later.", "err");
    }
  } catch {
    // fetch only throws when the server can't be reached at all
    show("Can't reach the server.", "err");
  } finally {
    button.disabled = false;
  }
});
