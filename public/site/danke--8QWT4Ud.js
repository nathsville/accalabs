import { b as p, s as c, m as u, g as _, $ as t, i as m, f as a, r as k, a as n } from "./site-C8FXstBN.js";
import { S as d } from "./contact-B5SVHJsu.js";
import "./pricing-DUq9C9lB.js";
p();
const { built: f, ghosts: i } = c();
function g() { try {
    const e = sessionStorage.getItem(d);
    return e ? JSON.parse(e) : null;
}
catch {
    return null;
} }
function y() { const entry = g(); const name = entry?.name?.trim().split(/\s+/)[0]; if (name) {
    t(".thanks__title span").textContent = "Thank you,";
    t(".thanks__name").textContent = name + "!";
} t(".thanks__lede").textContent = entry ? "Your message has been sent. I will reply to the email address you provided." : "Have a project in mind? Start with a message on the contact page."; t(".thanks__steps").innerHTML = "<li><span class=\"mono\">01</span><b>Discover</b><span>Tell me what you need, who it is for, and what success should look like.</span></li><li><span class=\"mono\">02</span><b>Plan</b><span>I turn the brief into a clear scope, page structure, and an agreed quote.</span></li><li><span class=\"mono\">03</span><b>Design</b><span>We align on the visual direction and key screens before building further.</span></li>"; if (!k) {
    n.set(".thanks__title span", { yPercent: 140 });
    n.set(".thanks .eyebrow, .thanks__lede, .thanks__steps li, .thanks__links", { y: 30, opacity: 0 });
    f.then(() => { n.to(".thanks__title span", { yPercent: 0, duration: 1.1, ease: "expo.out", stagger: 0.1 }); n.to(".thanks .eyebrow, .thanks__lede, .thanks__steps li, .thanks__links", { y: 0, opacity: 1, duration: 0.9, ease: "power3.out", stagger: 0.07, delay: 0.3 }); });
} }
y();
u();
_();
