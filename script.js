const navLinks = document.querySelectorAll(".nav-links a");

function normalizeRoute(route) {
  if (!route || route === "home") return "top";
  if (route === "works") return "video";
  return route;
}

function setActiveLink() {
  const current = normalizeRoute(location.hash.slice(1));
  navLinks.forEach((link) => {
    link.classList.toggle("active", normalizeRoute(link.getAttribute("href")?.replace("#", "")) === current);
  });
}

if (location.hash === "#works") {
  location.replace("#video");
}

document.querySelectorAll(".reveal").forEach((item) => item.classList.add("is-visible"));
window.addEventListener("hashchange", setActiveLink);
setActiveLink();
