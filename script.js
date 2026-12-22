// EDIT HERE: certificate list. Put each real PDF in certificates/ with the same file name.
const certificates = [
  { title: "Introduction to Data Science and AI", file: "data-science-ai.pdf", meta: "" },
  { title: "AI Fluency for Students", file: "ai-fluency.pdf", meta: "" },
  { title: "AI Python for Beginners", file: "ai-python.pdf", meta: "" },
  { title: "Introduction to Generative AI Studio", file: "generative-ai-studio.pdf", meta: "" },
  { title: "Introduction to Cybersecurity", file: "cybersecurity.pdf", meta: "Cisco Networking Academy, 18 December 2026" },
  { title: "One Week Internship Programme in Artificial Intelligence", file: "ai-internship.pdf", meta: "Marcello Tech, 12–19 October 2026" }
];

const $ = id => document.getElementById(id);
const make = (tag, props = {}) => Object.assign(document.createElement(tag), props);
if (window.pdfjsLib) pdfjsLib.GlobalWorkerOptions.workerSrc =
  "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js";
const load = url => pdfjsLib.getDocument({ url, isEvalSupported: false }).promise;

async function draw(pdf, number, width) {
  const page = await pdf.getPage(number);
  const scale = width / page.getViewport({ scale: 1 }).width;
  const viewport = page.getViewport({ scale });
  const canvas = make("canvas", { width: viewport.width, height: viewport.height });
  await page.render({ canvasContext: canvas.getContext("2d"), viewport }).promise;
  return canvas;
}

certificates.forEach(async cert => {
  const url = "certificates/" + cert.file;
  const card = make("article", { className: "card" });
  const thumb = make("button", { className: "thumb", textContent: "Loading preview", disabled: true });
  thumb.setAttribute("aria-label", "Preview " + cert.title);
  const actions = make("p", { className: "actions" });
  const view = make("button", { textContent: "Preview", disabled: true });
  actions.append(view);
  card.append(thumb, make("h3", { textContent: cert.title }), make("p", { className: "meta", textContent: cert.meta }), actions);
  $("gallery").append(card);
  try {
    const pdf = await load(url);
    thumb.replaceChildren(await draw(pdf, 1, 700));
    thumb.disabled = view.disabled = false;
    thumb.onclick = view.onclick = () => open(cert.title, pdf);
    const link = make("a", { className: "btn ghost", href: url, textContent: "Download PDF" });
    link.download = cert.file;
    actions.append(link);
  } catch (error) {
    thumb.textContent = "Certificate not available yet";
    console.warn("Could not load " + url, error);
  }
});

let current;
async function open(title, pdf) {
  current = pdf;
  $("vtitle").textContent = title;
  $("pages").replaceChildren();
  $("viewer").showModal();
  for (let n = 1; n <= pdf.numPages; n++) {
    const canvas = await draw(pdf, n, 1800);
    if (current !== pdf) return;
    $("pages").append(canvas);
  }
}
$("close").onclick = () => $("viewer").close();
$("viewer").onclose = () => { current = null; };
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
