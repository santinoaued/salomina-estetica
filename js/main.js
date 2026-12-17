// Salomina demo: reads data/site.json, renders the page, then adds the motion layer (GSAP + ScrollTrigger).
const $ = (id) => document.getElementById(id);
const el = (tag, attrs = {}, text) => {
  const node = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) node.setAttribute(k, v);
  if (text != null) node.textContent = text;
  return node;
};

const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
const selected = new Set();
let site;

const waLink = (message) => `https://wa.me/${site.business.whatsapp}?text=${encodeURIComponent(message)}`;

function serviceName(id) {
  for (const g of site.services) {
    const item = g.items.find((i) => i.id === id);
    if (item) return item.name;
  }
  return id;
}

function consultMessage(name, time) {
  const parts = [name ? `Hola Salomina, soy ${name}.` : "Hola Salomina."];
  parts.push(selected.size
    ? `Quiero consultar por: ${[...selected].map(serviceName).join(", ")}.`
    : "Quiero consultar por un turno.");
  if (time && time !== site.timeOptions[site.timeOptions.length - 1]) {
    parts.push(`Me queda mejor a la ${time.toLowerCase()}.`);
  }
  return parts.join(" ");
}

// Words wrapped in a mask so they can rise into place.
function maskWords(text) {
  const frag = document.createDocumentFragment();
  text.split(" ").forEach((word, i, arr) => {
    const w = el("span", { class: "w" });
    w.append(el("span", {}, word));
    frag.append(w);
    if (i < arr.length - 1) frag.append(" ");
  });
  return frag;
}

/* ---------- Render ---------- */

function renderHero() {
  const { texts } = site;
  $("lead").textContent = texts.lead;
  $("hero-cta").textContent = texts.heroCta;
  $("hero-cta").href = waLink(texts.defaultMessage);
  $("slot-img").src = site.photos.slot;
  $("band-img").src = site.photos.heroBand;
}

function renderMarquee() {
  const track = $("marquee");
  const items = [...site.marquee, ...site.marquee];
  items.forEach((name) => {
    const item = el("span", { class: "marquee__item" });
    item.append(name);
    item.insertAdjacentHTML("beforeend", '<svg aria-hidden="true"><use href="#flor"/></svg>');
    track.append(item);
  });
}

function toggleService(id) {
  selected.has(id) ? selected.delete(id) : selected.add(id);
  document.querySelectorAll(`.chip[data-id="${id}"]`).forEach((c) => {
    const on = selected.has(id);
    c.setAttribute("aria-pressed", String(on));
    c.setAttribute("aria-label", `${on ? "Quitar" : "Sumar"} ${serviceName(id)} ${on ? "de" : "a"} la consulta`);
  });
  renderPicked();
  updatePickbar();
}

function chip(item) {
  const b = el("button", {
    type: "button", class: "chip", "data-id": item.id, "aria-pressed": "false",
    "aria-label": `Sumar ${item.name} a la consulta`,
  });
  b.append(el("span", {}, item.name), el("span", { class: "chip__sign", "aria-hidden": "true" }, "+"));
  b.addEventListener("click", () => toggleService(item.id));
  return b;
}

function renderServices() {
  $("services-lead").textContent = site.texts.servicesLead;
  $("prices-note").textContent = site.texts.pricesNote;
  const fields = $("fields");
  site.services.forEach((group) => {
    const f = el("article", { class: "field", "data-color": group.color });
    const body = el("div", { class: "field__body" });
    body.append(el("p", { class: "field__blurb" }, group.blurb));
    const ul = el("ul", { class: "chips" });
    group.items.forEach((item) => {
      const li = el("li");
      li.append(chip(item));
      ul.append(li);
    });
    body.append(ul);
    const phrase = el("h3", { class: "field__phrase" });
    phrase.append(maskWords(group.group));
    f.append(body, phrase);
    fields.append(f);
  });
}

function renderFocus() {
  const { focus, texts } = site;
  $("focus-top").textContent = texts.focusTop;
  $("focus-bottom").textContent = texts.focusBottom;
  $("focus-img").src = focus.image;
  $("focus-img").alt = focus.alt;
  const caps = $("focus-captions");
  focus.stages.forEach((s) => {
    const c = el("div", { class: "caption" });
    c.append(el("h3", {}, s.title), el("p", {}, s.text));
    c.append(el("a", { class: "link", href: waLink(`Hola Salomina, quiero consultar por ${s.title.toLowerCase()}.`) }, "Consultar por WhatsApp"));
    caps.append(c);
  });
}

function renderProof() {
  const { proof, business } = site;
  const p = $("phrases");
  proof.phrases.forEach((ph, i) => {
    const text = i === 0 ? ph[0].toUpperCase() + ph.slice(1) : ph;
    p.append(el("span", i === 0 ? { class: "is-lit" } : {}, text));
    p.append(i < proof.phrases.length - 1 ? ", " : ".");
  });
  $("facts").textContent = proof.facts.join(" · ");
  $("proof-maps").href = business.mapsUrl;
  $("proof-img").src = site.photos.proof;
}

function renderPicked() {
  const box = $("picked");
  box.textContent = "";
  if (!selected.size) {
    box.append(el("p", {}, site.texts.contactEmpty));
    return;
  }
  [...selected].forEach((id) => {
    const b = el("button", { type: "button", class: "chip", "aria-label": `Quitar ${serviceName(id)} de la consulta` });
    b.append(el("span", {}, serviceName(id)), el("span", { class: "chip__sign", "aria-hidden": "true" }, "×"));
    b.addEventListener("click", () => toggleService(id));
    box.append(b);
  });
}

function updatePickbar() {
  const bar = $("pickbar");
  const n = selected.size;
  if (n) {
    bar.hidden = false;
    bar.textContent = `${n} ${n === 1 ? "tratamiento" : "tratamientos"} · Armar consulta`;
    requestAnimationFrame(() => bar.classList.remove("is-off"));
  } else {
    bar.classList.add("is-off");
  }
}

function renderContact() {
  const { business, texts, hours } = site;
  $("contact-note").textContent = texts.contactNote;
  const sel = $("f-time");
  sel.append(el("option", { value: "" }, "Horario preferido"));
  site.timeOptions.forEach((t) => sel.append(el("option", { value: t }, t)));
  $("consulta-form").addEventListener("submit", (e) => {
    e.preventDefault();
    window.open(waLink(consultMessage($("f-name").value.trim(), sel.value)), "_blank", "noopener");
  });
  renderPicked();
  $("c-address").textContent = `${business.address}, ${business.city}`;
  $("c-maps").href = business.mapsUrl;
  $("c-hours").textContent = hours.confirmed ? hours.lines.join(" · ") : hours.short;
  $("c-instagram").href = business.instagram;
  $("c-instagram").textContent = business.instagramHandle;
  $("contact-img").src = site.photos.contact;
  const bar = $("pickbar");
  bar.classList.add("is-off");
  // Hide the floating bar while the form or the footer is on screen.
  let near = false;
  new IntersectionObserver((entries) => {
    near = entries.some((e) => e.isIntersecting) || [...document.querySelectorAll("#consulta, #foot")].some((n) => {
      const r = n.getBoundingClientRect(); return r.top < innerHeight && r.bottom > 0;
    });
    bar.classList.toggle("is-away", near);
  }).observe($("consulta"));
  bar.addEventListener("transitionend", () => { if (!selected.size) bar.hidden = true; });
}

function renderFooter() {
  const { business, texts } = site;
  const invite = $("foot-invite");
  invite.textContent = "";
  texts.footerInvite.forEach((line) => invite.append(el("span", {}, line)));
  $("foot-cta").href = waLink(texts.defaultMessage);
  $("foot-ig").href = business.instagram;
  $("foot-legal").textContent = `${site.credits} Propuesta de Raudo Estudio, no es el sitio oficial de ${business.fullName}.`;
  const name = $("foot-name");
  name.textContent = "";
  [...business.name].forEach((ch) => name.append(el("span", {}, ch)));
}

function structuredData() {
  const { business } = site;
  const s = el("script", { type: "application/ld+json" });
  s.textContent = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "BeautySalon",
    name: business.fullName,
    address: {
      "@type": "PostalAddress", streetAddress: business.address, postalCode: business.postalCode,
      addressLocality: "Paraná", addressRegion: "Entre Ríos", addressCountry: "AR",
    },
    sameAs: [business.instagram],
    aggregateRating: { "@type": "AggregateRating", ratingValue: business.rating.value, reviewCount: business.rating.count },
  });
  document.head.append(s);
}

/* ---------- Behaviour that does not need GSAP ---------- */

function headerOnScroll() {
  const bar = $("bar");
  let last = scrollY;
  addEventListener("scroll", () => {
    const y = scrollY;
    bar.classList.toggle("is-hidden", y > last && y > 400);
    last = y;
  }, { passive: true });
}

function cyclePhrases() {
  if (reduceMotion) return;
  const spans = [...document.querySelectorAll("#phrases span")];
  let i = 0;
  setInterval(() => {
    spans[i].classList.remove("is-lit");
    i = (i + 1) % spans.length;
    spans[i].classList.add("is-lit");
  }, 2000);
}

/* ---------- Motion layer ---------- */

function motion() {
  const gsap = window.gsap;
  const ST = window.ScrollTrigger;
  if (!gsap || !ST || reduceMotion) {
    document.documentElement.classList.add("no-motion");
    return;
  }
  gsap.registerPlugin(ST);
  const desktop = matchMedia("(min-width: 641px)").matches;

  // Intro: the sentence rises word by word, the slot opens like an eye.
  const intro = gsap.timeline({ defaults: { ease: "expo.out" } });
  intro
    .from(".hero__title .w > span", { yPercent: 115, duration: 1.2, stagger: 0.09 })
    .from(".slot", { clipPath: "inset(0 50% 0 50% round 999px)", duration: 1.1, ease: "power4.inOut" }, 0.25)
    .from(".slot img", { scale: 1.6, duration: 1.6 }, 0.25)
    .from(".hero__foot > *", { y: 30, autoAlpha: 0, duration: 1, stagger: 0.1 }, 0.6)
    .from(".bar > *", { y: -20, autoAlpha: 0, duration: 0.8, stagger: 0.06 }, 0.4);

  // Signature: the hero photograph opens like a shutter, then drifts with the scroll.
  gsap.fromTo("#hero-band",
    { clipPath: "inset(100% 0% 0% 0% round 24px)" },
    { clipPath: "inset(0% 0% 0% 0% round 24px)", duration: 1.3, ease: "power4.inOut", delay: 0.7 });
  gsap.from("#band-img", { scale: 1.15, duration: 2, ease: "expo.out", delay: 0.7 });
  gsap.to("#band-img", { yPercent: -14, ease: "none", scrollTrigger: { trigger: "#hero-band", start: "top bottom", end: "bottom top", scrub: true } });

  // The flower in the brand turns as you scroll.
  gsap.to(".brand__flor", { rotate: 360, ease: "none", scrollTrigger: { start: 0, end: "max", scrub: 0.6 } });

  // Marquee: endless loop that speeds up with scroll velocity and follows its direction.
  const loop = gsap.to("#marquee", { xPercent: -50, ease: "none", duration: 36, repeat: -1 });
  let dir = 1;
  ST.create({
    onUpdate(self) {
      const v = self.getVelocity();
      if (Math.abs(v) > 20) dir = v > 0 ? 1 : -1;
      gsap.to(loop, { timeScale: dir * Math.min(1 + Math.abs(v) / 400, 6), duration: 0.3, overwrite: true });
      gsap.to(loop, { timeScale: dir, duration: 1.2, delay: 0.3, overwrite: false });
    },
  });

  // Generic entrances.
  gsap.utils.toArray(".reveal").forEach((node) => {
    if (node.closest(".hero")) return;
    gsap.from(node, { y: 40, autoAlpha: 0, duration: 1, ease: "expo.out", scrollTrigger: { trigger: node, start: "top 88%" } });
  });

  // Colour fields stack: each one sinks back as the next covers it.
  const fields = gsap.utils.toArray(".field");
  fields.forEach((f, i) => {
    gsap.from(f.querySelectorAll(".field__phrase .w > span"), {
      yPercent: 115, duration: 1.1, ease: "expo.out", stagger: 0.08,
      scrollTrigger: { trigger: f, start: "top 55%" },
    });
    gsap.from(f.querySelectorAll(".field__blurb, .chips li"), {
      y: 24, autoAlpha: 0, duration: 0.8, ease: "expo.out", stagger: 0.05,
      scrollTrigger: { trigger: f, start: "top 65%" },
    });
    const next = fields[i + 1];
    if (next) {
      const covered = { trigger: next, start: "top bottom", end: "top top", scrub: true };
      gsap.fromTo(f, { scale: 1, borderRadius: 0 }, { scale: 0.92, borderRadius: 24, ease: "none", scrollTrigger: covered });
      // Its content fades out before the next field covers it.
      gsap.to(f.querySelectorAll(".field__body, .field__phrase"), {
        autoAlpha: 0, ease: "none",
        scrollTrigger: { trigger: next, start: "top 85%", end: "top 30%", scrub: true },
      });
    }
  });

  // Focus: one frame, three distances, captions follow.
  const stages = site.focus.stages;
  const caps = gsap.utils.toArray(".caption");
  $("focus-captions").classList.add("is-scrubbed");
  gsap.set(caps.slice(1), { autoAlpha: 0, y: 20 });
  gsap.set("#focus-img", { transformOrigin: stages[0].origin });
  const tl = gsap.timeline({
    defaults: { ease: "power2.inOut" },
    scrollTrigger: { trigger: ".focus", start: "top top", end: "bottom bottom", scrub: 0.8 },
  });
  tl.from(".focus__frame", { clipPath: "inset(12% 12% 12% 12% round 24px)", duration: 1 })
    .from(".focus__bottom", { yPercent: 60, autoAlpha: 0, duration: 0.8 }, 0.2)
    .to("#focus-img", { scale: 1.8, transformOrigin: stages[1].origin, duration: 1.2 }, 1.2)
    .to(caps[0], { autoAlpha: 0, y: -20, duration: 0.4 }, 1.4)
    .to(caps[1], { autoAlpha: 1, y: 0, duration: 0.4 }, 1.8)
    .to("#focus-img", { scale: 3.2, transformOrigin: stages[2].origin, duration: 1.2 }, 2.6)
    .to(caps[1], { autoAlpha: 0, y: -20, duration: 0.4 }, 2.8)
    .to(caps[2], { autoAlpha: 1, y: 0, duration: 0.4 }, 3.2)
    .to({}, { duration: 0.6 });

  // Proof: the rating counts up, the photograph drifts.
  const score = { v: 0 };
  gsap.to(score, {
    v: site.business.rating.value, duration: 1.6, ease: "power3.out",
    scrollTrigger: { trigger: "#score", start: "top 85%" },
    onUpdate: () => { $("score").textContent = score.v.toFixed(1).replace(".", ","); },
  });
  gsap.to("#proof-img", { yPercent: -13, ease: "none", scrollTrigger: { trigger: ".proof__photo", start: "top bottom", end: "bottom top", scrub: true } });
  gsap.from(".proof__photo", { clipPath: "inset(0% 0% 100% 0% round 24px)", duration: 1.2, ease: "power4.inOut", scrollTrigger: { trigger: ".proof__photo", start: "top 80%" } });

  // Contact photo and the giant name in the footer.
  gsap.from(".contact__photo", { scale: 0.85, autoAlpha: 0, duration: 1.1, ease: "expo.out", scrollTrigger: { trigger: ".contact", start: "top 70%" } });
  gsap.from("#foot-name span", {
    yPercent: 100, duration: 1.2, ease: "expo.out", stagger: 0.05,
    scrollTrigger: { trigger: ".foot", start: "top 60%" },
  });

  // Magnetic buttons on devices with a precise pointer.
  if (desktop && matchMedia("(pointer: fine)").matches) {
    document.querySelectorAll(".magnetic").forEach((btn) => {
      const xTo = gsap.quickTo(btn, "x", { duration: 0.5, ease: "power3.out" });
      const yTo = gsap.quickTo(btn, "y", { duration: 0.5, ease: "power3.out" });
      btn.addEventListener("pointermove", (e) => {
        const r = btn.getBoundingClientRect();
        xTo((e.clientX - r.left - r.width / 2) * 0.3);
        yTo((e.clientY - r.top - r.height / 2) * 0.4);
      });
      btn.addEventListener("pointerleave", () => { xTo(0); yTo(0); });
    });
  }

  addEventListener("load", () => ST.refresh());
}

fetch("data/site.json")
  .then((r) => r.json())
  .then((data) => {
    site = data;
    renderHero();
    renderMarquee();
    renderServices();
    renderFocus();
    renderProof();
    renderContact();
    renderFooter();
    structuredData();
    headerOnScroll();
    cyclePhrases();
    motion();
  });
