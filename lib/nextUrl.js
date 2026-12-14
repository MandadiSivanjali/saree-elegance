// Works out where to send the shopper after login.
// Only allows pages on our own site, so nobody can use it to redirect elsewhere.
export function getNext() {
  const raw = new URLSearchParams(window.location.search).get("next") || "/";
  const ok =
    raw.startsWith("/") &&
    !raw.startsWith("//") &&
    !raw.startsWith("/\\") &&
    !/^\/(login|register)/.test(raw);
  return ok ? raw : "/";
}

// Used to keep the "next" page when moving between Login and Register
export function nextQuery() {
  const next = getNext();
  return next === "/" ? "" : "?next=" + encodeURIComponent(next);
}