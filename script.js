// EDIT HERE: certificates. Each needs a .pdf and a matching .jpg preview in certificates/.
const certificates = [
  { title: "Simulink Onramp", file: "simulink-onramp", meta: "MathWorks, 22 December 2026" },
  { title: "Machine Learning Onramp", file: "machine-learning-onramp", meta: "MathWorks, 20 December 2026" },
  { title: "Introduction to Cybersecurity", file: "cybersecurity", meta: "Cisco Networking Academy, 20 December 2026" }
];
const EMBEDDED = {};

const $ = id => document.getElementById(id);
const make = (tag, props = {}) => Object.assign(document.createElement(tag), props);
const path = name => EMBEDDED[name] || "certificates/" + name;

certificates.forEach(cert => {
  const card = make("article", { className: "card" });
  const thumb = make("button", { className: "thumb" });
  thumb.append(make("img", { src: path(cert.file + ".jpg"), alt: cert.title + " certificate" }));
  const view = make("button", { textContent: "Preview" });
  thumb.onclick = view.onclick = () => {
    $("vtitle").textContent = cert.title;
    $("pages").replaceChildren(make("img", { src: path(cert.file + ".jpg"), alt: cert.title + " certificate" }));
    $("viewer").showModal();
  };
  const link = make("a", { className: "btn ghost", href: path(cert.file + ".pdf"), textContent: "Download PDF" });
  link.download = cert.file + ".pdf";
  const actions = make("p", { className: "actions" });
  actions.append(view, link);
  card.append(thumb, make("h3", { textContent: cert.title }), make("p", { className: "meta", textContent: cert.meta }), actions);
  $("gallery").append(card);
});

$("close").onclick = () => $("viewer").close();
$("viewer").onclick = e => { if (e.target === $("viewer")) $("viewer").close(); };

// Mobile menu
$("menu").onclick = () => $("menu").setAttribute("aria-expanded", $("nav").classList.toggle("open"));
$("nav").onclick = () => { $("nav").classList.remove("open"); $("menu").setAttribute("aria-expanded", false); };

// Sections fade in on scroll
document.documentElement.classList.add("js");
const observer = new IntersectionObserver(list => list.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add("show"); observer.unobserve(e.target); }
}), { threshold: 0.05 });
document.querySelectorAll(".reveal").forEach(s => observer.observe(s));

// Meshing gears in the hero
function gear(x, y, teeth, offset, extra) {
  const m = 12, r = teeth * m / 2, step = 2 * Math.PI / teeth, points = [];
  for (let i = 0; i < teeth; i++)
    for (const [k, radius] of [[-.32, r - m], [-.17, r + m * .8], [.17, r + m * .8], [.32, r - m]])
      points.push(`${radius * Math.cos((i + k) * step)},${radius * Math.sin((i + k) * step)}`);
  return `<g transform="translate(${x} ${y})"><g class="spin ${extra}"><g transform="rotate(${offset})" fill="none" stroke="url(#g)" stroke-width="2.5">
    <polygon points="${points.join(" ")}"/><circle r="${r * .55}"/><circle r="12"/><path d="M12 0H${r * .55}M-12 0H${-r * .55}M0 12V${r * .55}M0-12V${-r * .55}"/></g></g></g>`;
}
$("gears").innerHTML = `<defs><linearGradient id="g" gradientUnits="userSpaceOnUse" x1="-90" y1="-90" x2="90" y2="90"><stop stop-color="#4f8cff"/><stop offset="1" stop-color="#a66bff"/></linearGradient></defs>`
  + gear(120, 130, 16, 0, "") + gear(276, 130, 10, 18, "b");
$("year").textContent = new Date().getFullYear();
