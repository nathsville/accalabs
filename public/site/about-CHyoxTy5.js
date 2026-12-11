const __vite__mapDeps = (i, m = __vite__mapDeps, d = (m.f || (m.f = ["site/ParticlePortraits-nA4jYpYC.js", "site/three.module-BtuJTZoY.js"]))) => i.map(i => d[i]);
import { b as T, s as M, c as L, d as W, m as E, e as P, g as $, $ as h, _ as R, r as f, a as u, S, f as m, W as A, h as O } from "./site-C8FXstBN.js";
const D = "/brand/identity.svg", j = "/brand/identity.svg", z = D, C = j, H = ["I am *Tri Putra Aditya*, an *Information Systems student* at Institut Teknologi Bachruddin Jusuf Habibie in Parepare, Indonesia.", "Through *accalabs*, I explore the connection between clear interfaces and useful systems. My portfolio includes public-service websites, business interfaces, and *interactive frontend concepts*.", "I am open to *freelance projects*, internships, full-time opportunities, and collaborations. I am still learning, and I prefer to let the work speak for itself."], x = [{ "title": "Make it useful.", "text": "A good website should help someone do something, not just give them something to scroll past." }, { "title": "Keep it clear.", "text": "Clear pages, honest scope, and straightforward communication from the first message." }, { "title": "Care about details.", "text": "Readable type, responsive behavior, and interaction feedback are part of the work, not extras." }, { "title": "Learn by building.", "text": "I am an Information Systems student. Building and reviewing real projects is how I keep learning." }, { "title": "Be honest about the work.", "text": "Concepts are labelled as concepts. Private systems stay private. No invented clients or results." }], B = ["TypeScript", "JavaScript", "React", "Next.js", "HTML", "CSS", "PHP", "Laravel", "Git", "GSAP", "Three.js", "Vite", "Vercel", "Responsive UI"], v = "I am *Aditya*, the developer behind *accalabs*. An Information Systems student in Parepare, building *useful* websites and learning through every project.", X = { "values": [{ "who": 0, "at": ".deck", "say": "Try dragging the cards." }], "tools": [{ "who": 0, "at": ".tools__field", "say": "A toolkit I keep learning with." }] }, N = "/brand/identity.svg", F = "/brand/identity.svg", I = "/brand/identity.svg", K = "/brand/identity.svg";
T();
const { built: U, ghosts: Y } = M(), k = o => { const d = o.getBoundingClientRect(); return d.bottom > 0 && d.top < window.innerHeight; };
async function G() { const title = h(".who__overlay"); if (!f) {
    u.set(title.children, { y: 30, opacity: 0 });
    U.then(() => u.to(title.children, { y: 0, opacity: 1, duration: 0.8, stagger: 0.08, delay: 0.4 }));
} }
function J() { const o = h(".lift"), d = h(".lift__pin"), i = h(".lift__card"), c = h(".lift__ribbon path"), t = window.matchMedia("(orientation: portrait)"), s = () => { i.classList.toggle("is-tall", t.matches); for (const a of o.querySelectorAll(".lift__img"))
    a.src = t.matches ? C : z; }; s(), t.addEventListener("change", s); const l = h(".lift__img--colour"); let e = 0; const p = () => { e = O(c), c.style.strokeDasharray = `${e} ${e}`; }; if (p(), window.addEventListener("resize", p), f)
    return; const r = () => { u.set(i, { clearProps: "x,y,width,height" }); const a = d.getBoundingClientRect(), g = i.getBoundingClientRect(); return { x: a.left - g.left, y: a.top - g.top, width: a.width, height: a.height }; }, n = u.timeline({ defaults: { ease: "none" }, scrollTrigger: { trigger: o, pin: d, start: "top top", end: "+=260%", scrub: .7, invalidateOnRefresh: !0 } }); n.fromTo(".lift__title > span > span", { yPercent: 110 }, { yPercent: 0, duration: .25, ease: "power3.out", stagger: .06 }, 0), n.fromTo(".lift__copy", { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: .25, ease: "power3.out" }, .12), n.fromTo(c, { strokeDashoffset: () => e }, { strokeDashoffset: 0, duration: .55, ease: "power1.inOut" }, 0), n.to(i, { x: () => r().x, y: () => r().y, width: () => r().width, height: () => r().height, borderRadius: 0, duration: .6, ease: "power2.inOut" }, .6), n.to(".lift__title, .lift__copy", { opacity: 0, y: -60, duration: .3, ease: "power2.in" }, .6), n.to(".lift__ribbon", { opacity: 0, scale: 1.15, duration: .35, ease: "power2.in" }, .62), n.fromTo(l, { opacity: 0 }, { opacity: 1, duration: .35 }, .8), n.fromTo(".lift__img", { scale: 1.25 }, { scale: 1, duration: .6 }, .6), n.to({}, { duration: .15 }, 1.1), n.to({}, { duration: .2 }); }
function V() { const o = h(".story__text"); o.innerHTML = H.map(i => { let c = !1; return `<p>${i.split(" ").map(s => { const l = s.startsWith("*"), e = /\*[.,:;!?]*$/.test(s); l && (c = !0); const p = m(s.replace(/\*/g, "")), r = `<span class="story__word${c ? " is-key" : ""}">${p}</span>`; return e && (c = !1), r; }).join(" ")}</p>`; }).join(""); const d = [...o.querySelectorAll(".story__word")]; if (f) {
    d.forEach(i => i.classList.add("is-read"));
    return;
} u.set(d, { opacity: .14 }), u.fromTo(d, { opacity: .14 }, { opacity: 1, ease: "none", stagger: .1, scrollTrigger: { trigger: o, start: "top 75%", end: "bottom 45%", scrub: .6 }, onUpdate() { for (const i of d)
        i.classList.toggle("is-read", Number(u.getProperty(i, "opacity")) > .9); } }), u.from(".story__title", { y: 40, opacity: 0, duration: 1, ease: "power3.out", scrollTrigger: { trigger: ".story", start: "top 75%", once: !0 } }); }
function q() {
    const o = h(".deck"), d = ["brand", "hot", "ink", "paper", "brand"], c = [...x.map((r, n) => {
            const a = document.createElement("article");
            return a.className = `card card--${d[n % d.length]}`, a.innerHTML = `
      <p class="card__num mono">${String(n + 1).padStart(2, "0")} / ${String(x.length).padStart(2, "0")}</p>
      <h3 class="card__title">${m(r.title)}</h3>
      <p class="card__text">${m(r.text)}</p>`, o.append(a), a;
        })], t = r => { c.forEach((n, a) => { const g = { x: 0, y: a * 14, rotation: a === 0 ? 0 : (a % 2 ? 1 : -1) * (2 + a), scale: 1 - a * .04, zIndex: c.length - a, opacity: a < 4 ? 1 : 0 }; r ? u.to(n, { ...g, duration: .6, ease: "expo.out" }) : u.set(n, g), n.classList.toggle("is-top", a === 0), n.setAttribute("aria-hidden", String(a !== 0)); }); };
    t(!1);
    let s = !1;
    const l = (r, n = 0, a = 0) => { if (s)
        return; s = !0; const g = c.shift(); u.fromTo(g, { x: n, rotation: a }, { x: r * window.innerWidth * .9, y: "-=120", rotation: r * 40, duration: .55, ease: "power2.in", onComplete: () => { c.push(g), t(!0), s = !1; } }), t(!0); };
    h(".values__next").addEventListener("click", () => l(1));
    let e = null;
    o.addEventListener("pointerdown", r => { const n = c[0]; !n || s || !(r.target instanceof Node) || !n.contains(r.target) || (o.setPointerCapture(r.pointerId), e = { x: r.clientX, card: n }, n.classList.add("is-dragging")); }), o.addEventListener("pointermove", r => { if (!e)
        return; const n = r.clientX - e.x; u.set(e.card, { x: n, rotation: n * .06 }); });
    const p = r => { if (!e)
        return; const n = r.clientX - e.x, a = e.card; a.classList.remove("is-dragging"), e = null, Math.abs(n) > 120 || Math.abs(n) > 30 && Math.abs(r.movementX) > 8 ? l(Math.sign(n) || 1, n, n * .06) : u.to(a, { x: 0, rotation: 0, duration: .8, ease: "elastic.out(1, 0.5)" }); };
    o.addEventListener("pointerup", p), o.addEventListener("pointercancel", p);
}
const Q = [[.02, .08, -8], [.27, 0, 5], [.55, .06, -4], [.76, .18, 9], [.08, .5, 6], [.36, .42, -6], [.6, .5, 3], [.8, .62, -9]], Z = [[0, 0, -5], [.5, .05, 4], [.03, .26, 3], [.48, .31, -4], [0, .52, -3], [.5, .56, 5], [.25, .77, -2], [.02, .8, 3]];
function tt() {
    const o = h(".desk__table"), d = A.filter(t => !t.maintained).map((t, s) => {
        const l = document.createElement("figure");
        return l.className = "print", l.innerHTML = `
      <img src="${t.image}" alt="Public website preview of ${m(t.title)}" loading="lazy" decoding="async" />
      <figcaption class="mono"><span>${m(t.title)}</span><span>${m(t.year)}</span></figcaption>`, o.append(l), u.set(l, { left: "50%", top: "50%", xPercent: -50, yPercent: -50, rotation: (s % 2 ? 1 : -1) * (2 + s * 1.5), zIndex: s }), l;
    }), i = t => { const s = o.clientWidth < 900 ? Z : Q; return s[t % s.length]; }, c = u.timeline({ paused: !0 });
    if (d.forEach((t, s) => { c.to(t, { left: () => `${i(s)[0] * 100}%`, top: () => `${i(s)[1] * 100}%`, xPercent: 0, yPercent: 0, rotation: () => i(s)[2], duration: 1, ease: "power3.inOut" }, s * .08); }), f) {
        c.progress(1);
        return;
    }
    S.create({ trigger: ".desk", pin: ".desk__pin", start: "top top", end: "+=130%", scrub: .6, animation: c, invalidateOnRefresh: !0 });
}
function et() { const o = h(".tools__field"), d = B.map((t, s) => { const l = document.createElement("span"); return l.className = `tool tool--${["plain", "brand", "plain", "hot", "plain", "outline"][s % 6]}`, l.textContent = t, o.append(l), { el: l, homeX: 0, homeY: 0, x: 0, y: 0, vx: 0, vy: 0 }; }), i = () => { const t = o.clientWidth, s = o.clientHeight, l = t < 480 ? 2 : t < 700 ? 3 : 5, e = Math.ceil(d.length / l); d.forEach((p, r) => { const n = r % l, a = Math.floor(r / l), g = Math.sin(r * 12.9898) * .28, _ = Math.cos(r * 78.233) * .25, y = (n + .5 + g + a % 2 * .35) / (l + .35) * t - p.el.offsetWidth / 2; p.homeX = Math.min(Math.max(y, 8), t - p.el.offsetWidth - 8), p.homeY = (a + .5 + _) / e * s - p.el.offsetHeight / 2; }); }; i(), new ResizeObserver(i).observe(o), document.fonts?.ready.then(i); let c = null; o.addEventListener("pointermove", t => { const s = o.getBoundingClientRect(); c = { x: t.clientX - s.left, y: t.clientY - s.top }; }), o.addEventListener("pointerleave", () => c = null), u.ticker.add((t, s) => { if (!k(o))
    return; const l = Math.min(s / 1e3, .033) * 60; for (const e of d) {
    let p = (e.homeX - e.x) * .06, r = (e.homeY - e.y) * .06;
    if (c && !f) {
        const n = e.x + e.el.offsetWidth / 2, a = e.y + e.el.offsetHeight / 2, g = n - c.x, _ = a - c.y, y = Math.hypot(g, _) || 1, b = 170;
        if (y < b) {
            const w = (1 - y / b) ** 2 * 9;
            p += g / y * w, r += _ / y * w;
        }
    }
    e.vx = (e.vx + p * l) * .82, e.vy = (e.vy + r * l) * .82, e.x += e.vx * l, e.y += e.vy * l, e.el.style.transform = `translate(${e.x.toFixed(1)}px, ${e.y.toFixed(1)}px) rotate(${(e.vx * .8).toFixed(1)}deg)`;
} }), d.forEach(t => { t.x = t.homeX, t.y = f ? t.homeY : -200 - Math.random() * 300; }); }
function nt() { const o = h(".manifesto__text"); o.innerHTML = v.split(" ").map(d => { const i = d.match(/^\*(.+)\*([.,:]?)$/); return i ? `<span class="m-word"><b>${m(i[1])}</b>${i[2]}</span>` : `<span class="m-word">${m(d)}</span>`; }).join(" "), o.setAttribute("aria-label", v.replace(/\*/g, "")), !f && u.fromTo(o.querySelectorAll(".m-word"), { opacity: .12 }, { opacity: 1, ease: "none", stagger: .35, duration: .6, scrollTrigger: { trigger: o, start: "top 80%", end: "bottom 45%", scrub: .6 } }); }
G();
nt();
J();
V();
q();
tt();
et();
L();
W();
E();
P(X, Y);
$();
