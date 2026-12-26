// Situka Community Foundation — site behaviour
const PHONE = "256702151468";                  // WhatsApp number, no "+"
const EMAIL = "situkacommunity@gmail.com";

/* GALLERY: put your photos in the images/ folder, then set "src" below,
   e.g. { src: "images/school-visit.jpg", caption: "School visit" } */
const PHOTOS = [
  { src: "", caption: "Education support" },
  { src: "", caption: "Health outreach" },
  { src: "", caption: "Skills training" },
  { src: "", caption: "Community clean-up" },
  { src: "", caption: "Volunteers at work" },
  { src: "", caption: "Community gatherings" }
];

const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];

const toggle = $(".toggle"), menu = $(".menu");
toggle?.addEventListener("click", () =>
  toggle.setAttribute("aria-expanded", menu.classList.toggle("open")));
document.addEventListener("keydown", e => {
  if (e.key === "Escape" && menu.classList.contains("open")) toggle.click();
});

const gallery = $("#gallery");
if (gallery) {
  const colours = ["--red", "--green-d", "--purple", "--blue"];
  const dialog = $("dialog");
  PHOTOS.forEach((p, i) => {
    const tile = document.createElement("button");
    tile.type = "button";
    tile.className = "tile" + (p.src ? "" : " empty");
    tile.style.setProperty("--c", `var(${colours[i % 4]})`);
    if (p.src) {
      const img = Object.assign(new Image(), { src: p.src, alt: p.caption, loading: "lazy" });
      tile.append(img);
      tile.addEventListener("click", () => {
        Object.assign($("img", dialog), { src: p.src, alt: p.caption });
        dialog.showModal();
      });
    }
    const cap = document.createElement("span");
    cap.textContent = p.caption;
    tile.append(cap);
    gallery.append(tile);
  });
  $("button", dialog).addEventListener("click", () => dialog.close());
}

/* Forms open WhatsApp or email with the message filled in (no server needed). */
$$("form[data-subject]").forEach(form => {
  form.addEventListener("submit", e => {
    e.preventDefault();
    const data = new FormData(form);
    const lines = [form.dataset.subject, ""];
    for (const [key, value] of data) if (value.trim()) lines.push(`${key}: ${value.trim()}`);
    const text = lines.join("\n");
    const byEmail = e.submitter?.value === "email";
    if (byEmail) {
      location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(form.dataset.subject)}&body=${encodeURIComponent(text)}`;
    } else {
      window.open(`https://wa.me/${PHONE}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
    }
    $(".status", form).textContent =
      `Your message is ready in ${byEmail ? "your email app" : "WhatsApp"}. Press send there to deliver it.`;
  });
});

// Preselect "?interest=Volunteer" etc.
const interest = new URLSearchParams(location.search).get("interest");
const select = $("select[name='I am interested in']");
if (interest && select && [...select.options].some(o => o.value === interest)) select.value = interest;

if ("IntersectionObserver" in window) {
  document.documentElement.classList.add("js");
  const io = new IntersectionObserver(entries => entries.forEach(en => {
    if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
  }), { threshold: .1 });
  $$(".reveal").forEach(el => io.observe(el));
}

$$("[data-year]").forEach(el => el.textContent = new Date().getFullYear());
