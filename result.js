function classify(path, error, elapsed) {
  if (elapsed < 0 || elapsed > 600000) return "expired";
  if (/^\/(ar|en)\/login\/?$/.test(path) && error === "oauth") return "error";
  if (/^\/(ar|en)\/appeals\/?$/.test(path)) return "appeal";
  if (/^\/(ar|en)\/home\/?$/.test(path)) return "home";
  return "unknown";
}
