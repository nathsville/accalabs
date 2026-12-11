/**
 * Deterministically adapt the preserved reference without editing its inputs.
 * Data/function changes use the TypeScript AST, not broad minified-code regexes.
 */
import { readFile, writeFile, mkdir, readdir } from "node:fs/promises";
import path from "node:path";
import ts from "typescript";
import { load } from "cheerio";
import { profile, projects, process as workflow, services, plans, values } from "../content/profile.mjs";
import { translate } from "../content/translations.mjs";
import { theme, applyPalette, applyShaderPalette } from "../content/theme.mjs";

const shared = "site-C8FXstBN.js";
const root = path.resolve(import.meta.dirname, "..");
const outputPages = path.join(root, "content", "pages");
const outputAssets = path.join(root, "public", "site");
await mkdir(outputPages, { recursive: true });
await mkdir(outputAssets, { recursive: true });

const sharedData = {
  Zt: { name: profile.brand, email: profile.email, place: profile.place, reply: "as soon as possible", combinedAge: "" },
  Pu: [{ name: profile.shortName, role: profile.role, color: theme.brand, photo: "/brand/identity.svg" }],
  Qf: projects,
  ku: profile.socials,
  hd: workflow,
  fd: { work: [{ who: 0, at: ".work__row:first-child", say: "These projects are live. Explore them." }], contact: [{ who: 0, at: ".outro__button", say: "Let's talk about your idea." }] },
};

const aboutData = {
  D: "/brand/identity.svg", j: "/brand/identity.svg", N: "/brand/identity.svg", F: "/brand/identity.svg", I: "/brand/identity.svg", K: "/brand/identity.svg",
  H: [
    "I am *Tri Putra Aditya*, an *Information Systems student* at Institut Teknologi Bachruddin Jusuf Habibie in Parepare, Indonesia.",
    "Through *accalabs*, I explore the connection between clear interfaces and useful systems. My portfolio includes public-service websites, business interfaces, and *interactive frontend concepts*.",
    "I am open to *freelance projects*, internships, full-time opportunities, and collaborations. I am still learning, and I prefer to let the work speak for itself.",
  ],
  x: values,
  B: profile.tools,
  v: `I am *${profile.shortName}*, the developer behind *accalabs*. An Information Systems student in Parepare, building *useful* websites and learning through every project.`,
  X: { values: [{ who: 0, at: ".deck", say: "Try dragging the cards." }], tools: [{ who: 0, at: ".tools__field", say: "A toolkit I keep learning with." }] },
};

function parse(source, name = "module.js") {
  return ts.createSourceFile(name, source, ts.ScriptTarget.Latest, true, ts.ScriptKind.JS);
}
function detached(node) {
  // Parsed replacement nodes must not keep offsets into a different source file:
  // the printer would otherwise read literal spellings from the vendor module.
  const clear = current => {
    ts.setTextRange(current, { pos: -1, end: -1 });
    current.flags |= ts.NodeFlags.Synthesized;
    current.original = undefined;
    ts.forEachChild(current, clear);
  };
  clear(node);
  return node;
}
function expression(value) {
  return detached(parse(`const replacement = ${JSON.stringify(value)};`).statements[0].declarationList.declarations[0].initializer);
}
function codeExpression(source) {
  return detached(parse(`const replacement = ${source};`).statements[0].declarationList.declarations[0].initializer);
}

function personalizeModule(source, file) {
  // Four letters per line for acca/labs on mobile, instead of the old 5/6 split.
  if (file === "index-wfjLeD_c.js") {
    source = source.replace('_===5?', '_===4?').replace('t.clientWidth*.3', 't.clientWidth*.43');
  }
  if (file === "pricing-Dbcah-Y7.js") {
    source = source.replace('>CHF</span>', '>${t.price[1]===null?"from Rp":"Rp"}</span>');
  }
  const ast = parse(source, file);
  let data = {};
  const functions = {};
  const expressions = {};
  if (file === shared) {
    data = sharedData;
    // Preserve the established animation calls, but map both historical cursor
    // channels to one person. No fake second employee or duplicated identity.
    const node = ast.statements.find(n => ts.isFunctionDeclaration(n) && n.name.text === "pd");
    const original = node.getText(ast);
    const cursor = 'new ed(Xe(".ghosts"),Pu)';
    if (!original.includes(cursor)) throw new Error("Reference cursor API changed; review the adapter.");
    functions.pd = original.replace(cursor, `new Proxy(${cursor},{get(target,key){const value=target[key];if(["place","position","say","follow","idle"].includes(key))return(index,...args)=>value.call(target,0,...args);return typeof value==="function"?value.bind(target):value},set(target,key,value){target[key]=value;return true}})`);
    functions.md = `function md(){console.log("accalabs — Tri Putra Aditya\\nFullstack developer · Parepare, Indonesia\\n${profile.email}")}`;
    functions.ud = 'function ud(project){return project.slug||Kh(project.title)}';
  }
  if (file === "about-CHyoxTy5.js") {
    data = aboutData;
    // No portrait was supplied. Never render the reference studio's faces, even
    // as particles; show the authored identity graphic instead.
    functions.G = 'async function G(){const title=h(".who__overlay");if(!f){u.set(title.children,{y:30,opacity:0});U.then(()=>u.to(title.children,{y:0,opacity:1,duration:.8,stagger:.08,delay:.4}))}}';
  }
  if (file === "pricing-DUq9C9lB.js") {
    data = { n: services, e: services.slice(0, 6), t: plans, i: "Indicative prices in Indonesian rupiah (IDR). Final scope and price are agreed before work starts. Domain, hosting, paid services, and ongoing maintenance are separate.", a: { plans: [{ who: 0, at: ".plan:nth-child(2) .plan__price", say: "A flexible starting point." }] } };
  }
  if (file === "pricing-Dbcah-Y7.js") {
    functions.p = 'function p(plan,progress=1){const[min,max]=plan.price;const amount=value=>Math.round(value*progress/1000)*1000;const format=value=>amount(value).toLocaleString("id-ID");return max===null?format(min):`${format(min)}–${format(max)}`}';
  }
  if (file === "contact-B5SVHJsu.js") {
    data = { t: "/api/contact", o: "accalabs:sent", c: [...plans.map(p => p.name), "Something else"], i: ["Under Rp500.000", "Rp500.000–1.000.000", "Rp1.000.000–2.500.000", "Above Rp2.500.000", "Not sure yet"], p: { ask: [{ who: 0, at: ".ask__button", say: "Your message comes directly to me." }] } };
  }
  if (file === "project-Dkb2O3o-.js") {
    data = { g: profile.brand };
    expressions.y = 'location.origin + "/project?p=" + _(e)';
    expressions.h = 'e.intro';
    expressions.b = 'e.title + " — accalabs project"';
  }
  if (file === "danke--8QWT4Ud.js") {
    functions.y = `function y(){const entry=g();const name=entry?.name?.trim().split(/\\s+/)[0];if(name){t(".thanks__title span").textContent="Thank you,";t(".thanks__name").textContent=name+"!"}t(".thanks__lede").textContent=entry?"Your message has been sent. I will reply to the email address you provided.":"Have a project in mind? Start with a message on the contact page.";t(".thanks__steps").innerHTML=${JSON.stringify(workflow.slice(0, 3).map((p, i) => `<li><span class="mono">0${i + 1}</span><b>${p.title}</b><span>${p.text}</span></li>`).join(""))};if(!k){n.set(".thanks__title span",{yPercent:140});n.set(".thanks .eyebrow, .thanks__lede, .thanks__steps li, .thanks__links",{y:30,opacity:0});f.then(()=>{n.to(".thanks__title span",{yPercent:0,duration:1.1,ease:"expo.out",stagger:.1});n.to(".thanks .eyebrow, .thanks__lede, .thanks__steps li, .thanks__links",{y:0,opacity:1,duration:.9,ease:"power3.out",stagger:.07,delay:.3})})}}`;
  }
  const result = ts.transform(ast, [context => {
    const visit = node => {
      if (ts.isVariableDeclaration(node) && ts.isIdentifier(node.name) && expressions[node.name.text]) {
        return ts.factory.updateVariableDeclaration(node, node.name, node.exclamationToken, node.type, codeExpression(expressions[node.name.text]));
      }
      if (ts.isVariableDeclaration(node) && ts.isIdentifier(node.name) && Object.hasOwn(data, node.name.text)) {
        return ts.factory.updateVariableDeclaration(node, node.name, node.exclamationToken, node.type, expression(data[node.name.text]));
      }
      if (ts.isFunctionDeclaration(node) && node.name && functions[node.name.text]) {
        return detached(parse(functions[node.name.text]).statements[0]);
      }
      if (ts.isStringLiteral(node)) return ts.factory.createStringLiteral(translate(node.text));
      if (ts.isNoSubstitutionTemplateLiteral(node)) return ts.factory.createNoSubstitutionTemplateLiteral(translate(node.text));
      if (ts.isTemplateHead(node)) return ts.factory.createTemplateHead(translate(node.text));
      if (ts.isTemplateMiddle(node)) return ts.factory.createTemplateMiddle(translate(node.text));
      if (ts.isTemplateTail(node)) return ts.factory.createTemplateTail(translate(node.text));
      return ts.visitEachChild(node, visit, context);
    };
    return root => ts.visitNode(root, visit);
  }]);
  let output = ts.createPrinter({ newLine: ts.NewLineKind.LineFeed }).printFile(result.transformed[0]);
  result.dispose();
  // Module preload maps are resolved from the document origin, not import.meta.url.
  output = output.replaceAll('"assets/', '"site/');
  output = output.replaceAll("https://sbwebdesign.ch", "__ACCALABS_ORIGIN__");
  output = output.replace(/(["'`])__ACCALABS_ORIGIN__([^"'`]*)(["'`])/g, (all, quote, suffix, end) => {
    if (quote !== end) return all;
    return quote === '`' ? '`' + '${location.origin}' + suffix + '`' : `location.origin + ${JSON.stringify(suffix)}`;
  });
  if (file === "project-Dkb2O3o-.js") {
    // The server renders one canonical tag. Keep it authoritative and only
    // create a fallback tag for an old page without one.
    output = output.replace(
      /const y = location\.origin \+ "\/project\?p=" \+ _\(e\), S = document\.createElement\("link"\);\s*S\.rel = "canonical";\s*S\.href = y;\s*document\.head\.append\(S\);/,
      'const y = location.origin + "/project?p=" + _(e);\nlet S = document.head.querySelector(\'link[rel="canonical"]\');\nif (!S) {\n    S = document.createElement("link");\n    S.rel = "canonical";\n    S.href = y;\n    document.head.append(S);\n}',
    );
    // Do not overwrite the server-rendered og:url either. The existing fallback
    // below still creates one when the tag is absent.
    output = output.replace('const M = [["og:url", y], ', "const M = [");
    output = output.replace(
      "eine Website, by hand gestaltet und gebaut von accalabs. Ohne Baukasten, ohne Vorlage, mit Liebe zum Detail.",
      "a website designed and built by accalabs, without a template, with attention to detail.",
    );
  }
  // The original thank-you view and our local contact adapter share this key.
  output = output.replaceAll("accalabs:sent", "accalabs:sent");
  return applyPalette(output).replaceAll("💙", "· ink green");
}

for (const file of await readdir(path.join(root, "public", "assets"))) {
  if (!/\.(js|css)$/.test(file)) continue;
  const source = await readFile(path.join(root, "public", "assets", file), "utf8");
  // Preserve rendering algorithms; adapt only the display color uniforms of the
  // signature ink effects. The original vendor inputs stay byte-identical.
  const library = /^(three\.module|HeroLiquid|FluidCursor|FluidField|CodeHands|ParticlePortraits)-/.test(file);
  const themedShader = /^(HeroLiquid|FluidField|CodeHands)-/.test(file);
  const output = themedShader ? applyShaderPalette(source, file)
    : file.endsWith(".css") ? applyPalette(source)
    : file.endsWith(".js") && !library ? personalizeModule(source, file) : source;
  await writeFile(path.join(outputAssets, file), output);
}

const socialHtml = profile.socials.map(s => `<a href="${s.url}" target="_blank" rel="noopener noreferrer">${s.name} ↗</a>`).join(" ");
const titles = { index: "Tri Putra Aditya — Fullstack Developer | accalabs", work: "Selected Work — accalabs", about: "About Tri Putra Aditya — accalabs", pricing: "Services & Pricing — accalabs", contact: `Contact ${profile.shortName} — accalabs`, project: "Project — accalabs", danke: "Thank you — accalabs", impressum: "Site Information — accalabs", datenschutz: "Privacy — accalabs", agb: "Project Terms — accalabs" };
const description = "Tri Putra Aditya is a fullstack developer and Information Systems student in Parepare, Indonesia. Explore live web projects, services, and collaboration opportunities at accalabs.";
const legal = {
  impressum: `<h1>Site information.</h1><h2>Who runs this site</h2><p>accalabs is the personal portfolio of Tri Putra Aditya, a fullstack developer and Information Systems student at Institut Teknologi Bachruddin Jusuf Habibie.</p><p>Based in Parepare, South Sulawesi, Indonesia. Contact: <a href="mailto:${profile.email}">${profile.email}</a> or <a href="https://wa.me/6289685147478">WhatsApp</a>.</p><h2>About the projects</h2><p>Live project links are supplied by the portfolio owner or found in their public GitHub repositories. A public deployment does not establish a commercial relationship, official employment, or a particular project outcome. Reference-led concepts are identified on their project pages. Government-system previews are restricted to public pages; no protected records are displayed.</p><h2>Design and asset credits</h2><p>This portfolio adapts the public visual and animation baseline of <a href="https://sbwebdesign.ch/" rel="noopener noreferrer" target="_blank">Seiler &amp; Bruttel Webdesign</a>. It is not affiliated with that studio. Original reference code, design, fonts, and third-party assets retain their respective rights. Reuse permission must be checked before public or commercial publication. The accalabs identity graphic was authored for this portfolio; project previews are screenshots of their public pages.</p>`,
  datenschutz: `<h1>Privacy.</h1><h2>Contact enquiries</h2><p>The contact form asks for your name and email, with optional company, project type, budget, deadline, and message. These details are used to discuss your enquiry. Do not include passwords, identity documents, resident data, or confidential reporting information.</p><h2>Delivery and hosting</h2><p>This site is hosted on Vercel. The contact form passes your name, email, and enquiry details to Resend for delivery to Tri Putra Aditya. Vercel and Resend may process technical request data under their own privacy terms. Enquiries remain in the owner's email inbox until the conversation is handled or deletion is requested. No analytics, advertising, or behavioural tracking service is configured on this site.</p><h2>Browser storage</h2><p>Session storage remembers whether the introductory animation has played. After a successfully delivered enquiry, it temporarily stores your name to personalise the thank-you screen in the same browser tab. This information can be removed by closing the tab or clearing site storage.</p><h2>External links</h2><p>GitHub, social profiles, WhatsApp, and live project websites are separate services with their own policies. No private project data is copied into this portfolio.</p><h2>Your questions</h2><p>For a privacy question or deletion request, email <a href="mailto:${profile.email}">${profile.email}</a>. This notice describes the current implementation and is not a claim of legal certification.</p>`,
  agb: `<h1>Project terms.</h1><h2>Start with a clear scope</h2><p>The services and prices on this site are indicative starting points, not an automatic order or a binding quote. Before any paid work begins, we agree in writing on deliverables, features, price, revisions, timeline, and payment milestones.</p><h2>What pricing covers</h2><p>Landing page: Rp350.000–650.000. Business website: Rp750.000–1.400.000. Web application: from Rp1.500.000 for an agreed core workflow. Domain registration, hosting, paid APIs, third-party subscriptions, copywriting, and ongoing maintenance are separate unless explicitly included in the quote.</p><h2>Timeline and revisions</h2><p>Published timelines are estimates, not guarantees. They depend on the agreed features and timely access to content and feedback. Additional pages, features, or revision rounds require an updated agreement.</p><h2>Content and third-party assets</h2><p>You should have the right to use the text, branding, images, and data supplied for a project. Any use of a reference design, licensed tool, or third-party asset must be reviewed separately. Ownership, licensing, source handover, and support are specified in the project agreement.</p><h2>No payment on this site</h2><p>This portfolio does not collect payments or create a paid contract through the contact form. Questions can be sent to <a href="mailto:${profile.email}">${profile.email}</a>.</p>`,
};

for (const file of await readdir(path.join(root, "reference", "pages"))) {
  if (!file.endsWith(".html")) continue;
  const page = file.replace(".html", "");
  const $ = load(await readFile(path.join(root, "reference", "pages", file), "utf8"));
  $("html").attr("lang", "en");
  $("title").text(titles[page]);
  $('meta[name="description"], meta[property="og:description"], meta[name="twitter:description"]').attr("content", description);
  $('meta[property="og:title"], meta[name="twitter:title"]').attr("content", titles[page]);
  $('meta[property="og:site_name"]').attr("content", profile.brand);
  $('meta[property="og:locale"]').attr("content", "en_US");
  $('meta[property="og:image"], meta[name="twitter:image"]').attr("content", "/brand/social.png");
  $('meta[property="og:image:alt"]').attr("content", "accalabs — Tri Putra Aditya, Fullstack Developer");
  $('link[rel="icon"], link[rel="apple-touch-icon"]').remove();
  $("head").append('<link rel="icon" href="/brand/icon.svg" type="image/svg+xml"><link rel="stylesheet" href="/brand/personal.css">');
  $("[src], [href]").each((_, node) => {
    for (const attr of ["src", "href"]) {
      const value = $(node).attr(attr);
      if (value?.startsWith("/assets/") && /\.(?:js|css)$/.test(value)) $(node).attr(attr, value.replace("/assets/", "/site/"));
    }
  });
  // Text and accessibility translation; never translate/execute inline loader JS.
  $("body *").not("script, style, svg, path").each((_, node) => {
    for (const child of node.children || []) if (child.type === "text") child.data = translate(child.data);
    for (const attr of ["aria-label", "alt", "placeholder"]) {
      const value = $(node).attr(attr);
      if (value) $(node).attr(attr, translate(value));
    }
  });
  $(".loader__word").text(profile.brand);
  $(".bar__logo").html('<b>acca</b><span>labs</span>').attr("aria-label", "accalabs — home");
  $('[data-bind="email"]').text(profile.email);
  $('[data-bind="mailto"]').attr("href", `mailto:${profile.email}`);
  $('[data-bind="place"]').text(profile.place);
  $(".reach__socials").html(socialHtml);
  $('a[href^="tel:"]').attr("href", `tel:${profile.phone}`).text(profile.displayPhone);
  $(".foot__copy").html(`© <span data-bind="year"></span> ${profile.brand} · ${profile.name}`);
  $(".outro__button > span").html("Start a<br>project");

  if (page === "index") {
    $(".hero__kicker > span:first-child").text("Tri Putra Aditya · Fullstack developer");
    $(".hero__word").attr("aria-label", profile.brand);
    $(".hero__claim").html('Built to work.<span class="hero__mark">Made to feel.<svg viewBox="0 0 300 24" preserveAspectRatio="none" aria-hidden="true"><path d="M4 12C70 6 120 19 180 19S265 8 296 12"/></svg></span>');
    $("#hallo").replaceWith(`<template id="hallo">Hello, source reader. If you care how things are built, we will get along. Write to ${profile.email} and mention "view-source".</template>`);
    $(".decide__text").html('A website is a thousand small decisions. I think through each one <span class="decide__key"><svg viewBox="0 0 300 24" preserveAspectRatio="none" aria-hidden="true"><path d="M4 16 C 60 6, 120 22, 180 12 S 270 8, 296 14"/></svg>by hand</span>.');
    $(".team__heading").html("One developer.<br>Every detail.");
    $(".team__lede").text(`I am ${profile.shortName}, the developer behind accalabs. ${profile.education}. I connect thoughtful interfaces with useful functionality, and I work directly with you from the first brief to launch.`);
    $(".team__lede").after(`<p class="availability mono">${profile.availability}</p>`);
  }
  if (page === "work") {
    $(".work-head__lede").text("Public-service portals, business websites, and interactive experiments. These are live deployments I have worked on. Concept projects are labelled; protected systems show only their public entry pages.");
  }
  if (page === "about") {
    $(".who__cloud").replaceWith($('<div class="personal-who-art" aria-hidden="true"></div>').text(profile.shortName).append("<span>.</span>"));
    $(".who__name--b").remove();
    $(".who__name--a b").text(profile.name);
    $(".who__name--a span").text(profile.role);
    $(".who__title").text("About me.");
    $(".who .eyebrow").text("The person behind accalabs");
    $(".lift__title").html("<span><span>Ideas into</span></span><span><span>working websites.</span></span>");
    $(".lift__copy p").text("I work across interfaces and functionality, connecting the details you see with the systems that make them useful. Clear scope, direct communication, and a willingness to keep learning.");
    $(".lift__img").attr("src", "/brand/identity.svg").attr("alt", "TPA — authored identity graphic, not a portrait");
    $(".desk__title").html("Built with<br>intention.");
    const origin = $('<div class="brand-origin"></div>');
    origin.append($("<h2></h2>").text(profile.brandStory.heading));
    origin.append($("<p></p>").text(profile.brandStory.text));
    $(".manifesto").append(origin);
  }
  if (page === "pricing") {
    $(".price-head__title").html("Fair scope.<br>Fair price.");
    $(".price-head__lede").text("Accessible starting points for a clearly scoped project. We agree on the work and a written quote before development starts. Prices are in Indonesian rupiah, with no hidden promise of unlimited features.");
  }
  if (page === "contact") {
    $(".ask__form").attr("action", "/api/contact");
    $(".ask__sentence").html(`Hi, I am <label class="slot" data-required><span class="slot__mirror" aria-hidden="true"></span><input size="1" name="name" maxlength="100" autocomplete="name" placeholder="your name" aria-label="Your name"></label> from <label class="slot"><span class="slot__mirror" aria-hidden="true"></span><input size="1" name="company" maxlength="200" autocomplete="organization" placeholder="your company" aria-label="Your company (optional)"></label>. I need <span class="pills" role="radiogroup" aria-label="What you need" data-name="type"></span>, my budget is <span class="pills" role="radiogroup" aria-label="Your budget" data-name="budget"></span> and my ideal deadline is <label class="slot"><span class="slot__mirror" aria-hidden="true"></span><input size="1" name="when" maxlength="200" placeholder="when?" aria-label="Your deadline"></label>. You can reach me at <label class="slot slot--mail" data-required><span class="slot__mirror" aria-hidden="true"></span><input size="1" name="email" maxlength="200" type="email" autocomplete="email" placeholder="you@example.com" aria-label="Your email"></label>.`);
    $(".ask__privacy").html('Your details are used to reply to your enquiry. Read the <a href="datenschutz">privacy policy</a>.');
    $(".reach").append(`<p class="availability mono">${profile.availability}</p>`);
  }
  if (legal[page]) {
    $("main").html(`<section id="top" class="personal-legal">${legal[page]}</section>`);
  }
  // Inline loader remains operational; only its tab-memory key changes.
  $("script:not([src])").each((_, node) => $(node).html(($(node).html() || "").replaceAll("sb-built", "accalabs-built")));
  await writeFile(path.join(outputPages, file), applyPalette($.html()));
}

await writeFile(path.join(root, "content", "project-sources.json"), JSON.stringify({
  verifiedAt: "2026-12-10",
  method: "Public GET and browser previews only. No credentials, form submissions, or protected data used.",
  projects: projects.map(({ slug, title, url, repository }) => ({ slug, title, url, repository, ownership: "Supplied by portfolio owner; not independently established", completionDate: "Not supplied" })),
}, null, 2) + "\n");
console.log(`Personalized ${Object.keys(titles).length} pages and ${projects.length} live projects for ${profile.brand}.`);
