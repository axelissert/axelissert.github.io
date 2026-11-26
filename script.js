const PROFIL = {
  prenom: "Axel",
  nom: "ISSERT",
  ecole: "MyDigitalSchool Montpellier",
  entreprise: "EMITY",
  alternanceDates: "2025 → 2027",
  email: "axel.issert@my-digital-school.org",
  github: "https://github.com/axelissert",
  cv: "cv.html"
};

document.querySelectorAll("[data-cfg]").forEach((el) => {
  const v = PROFIL[el.dataset.cfg];
  if (v) el.textContent = v;
});

document.querySelectorAll("[data-href]").forEach((el) => {
  const key = el.dataset.href;
  const v = PROFIL[key];
  if (!v) return;
  el.href = key === "email" ? "mailto:" + v : v;
});

document.querySelectorAll("[data-short]").forEach((el) => {
  const v = PROFIL[el.dataset.short];
  if (v) el.textContent = v.replace(/^https?:\/\/(www\.)?/, "");
});

const menuBtn = document.querySelector(".menu-btn");
const nav = document.querySelector(".nav");
if (menuBtn && nav) {
  menuBtn.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", String(open));
  });
}

const filterBar = document.querySelector(".filters");
if (filterBar) {
  const rows = document.querySelectorAll(".rows .row");
  filterBar.addEventListener("click", (e) => {
    const btn = e.target.closest("button");
    if (!btn) return;
    filterBar.querySelectorAll("button").forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
    const f = btn.dataset.f;
    rows.forEach((r) => {
      r.hidden = f !== "all" && !r.dataset.cat.split(" ").includes(f);
    });
  });
}

document.querySelectorAll("[data-doc]").forEach((li) => {
  const a = li.querySelector("a");
  const state = li.querySelector(".todo");
  if (!a || !state || location.protocol === "file:") return;
  fetch(a.href, { method: "HEAD" }).then((r) => {
    if (r.ok) {
      state.textContent = li.dataset.doc;
      state.classList.remove("todo");
    }
  }).catch(() => {});
});
