/* AI Made Simple — site behaviour. Settings live in config.js */
(function () {
  "use strict";
  var C = window.SITE_CONFIG || {};
  // Corporate pages use InteGreat's contact details
  if (C.contactCorporate && /corporate|thank-you/.test(location.pathname)) {
    C.contact = C.contact || {};
    for (var ck in C.contactCorporate) C.contact[ck] = C.contactCorporate[ck];
  }
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  /* A value counts as "set" when it is non-empty and not a [placeholder] */
  function isSet(v) {
    return typeof v === "string" && v.trim() !== "" && !/\[|XXXX|YOUR[-_]/i.test(v);
  }
  function get(path) {
    return path.split(".").reduce(function (o, k) { return o == null ? o : o[k]; }, C);
  }

  /* ---------- Icons (Lucide-style) ---------- */
  var P = {
    calendar: '<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
    clock: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
    video: '<path d="m22 8-6 4 6 4V8Z"/><rect x="2" y="6" width="14" height="12" rx="2"/>',
    tag: '<path d="M12.6 2.6A2 2 0 0 0 11.2 2H4a2 2 0 0 0-2 2v7.2a2 2 0 0 0 .6 1.4l8.7 8.7a2.4 2.4 0 0 0 3.4 0l6.6-6.6a2.4 2.4 0 0 0 0-3.4z"/><circle cx="7.5" cy="7.5" r="1.2" fill="currentColor"/>',
    check: '<path d="M20 6 9 17l-5-5"/>',
    alert: '<circle cx="12" cy="12" r="10"/><path d="M12 8v4M12 16h.01"/>',
    users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>',
    chat: '<path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/>',
    mail: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>',
    sparkles: '<path d="M9.9 15.5a2 2 0 0 0-1.4-1.4l-6.1-1.6a.5.5 0 0 1 0-1l6.1-1.6a2 2 0 0 0 1.4-1.4l1.6-6.1a.5.5 0 0 1 1 0l1.6 6.1a2 2 0 0 0 1.4 1.4l6.1 1.6a.5.5 0 0 1 0 1l-6.1 1.6a2 2 0 0 0-1.4 1.4l-1.6 6.1a.5.5 0 0 1-1 0z"/>',
    target: '<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>',
    shield: '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/>',
    book: '<path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>',
    gift: '<rect x="3" y="8" width="18" height="4" rx="1"/><path d="M12 8v13"/><path d="M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7"/><path d="M7.5 8a2.5 2.5 0 0 1 0-5A4.8 8 0 0 1 12 8a4.8 8 0 0 1 4.5-5 2.5 2.5 0 0 1 0 5"/>',
    award: '<circle cx="12" cy="8" r="6"/><path d="M15.48 12.89 17 22l-5-3-5 3 1.52-9.11"/>',
    arrow: '<path d="M5 12h14M12 5l7 7-7 7"/>',
    menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
    close: '<path d="M18 6 6 18M6 6l12 12"/>',
    download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m7 10 5 5 5-5M12 15V3"/>',
    phone: '<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.96.4 1.9.7 2.8a2 2 0 0 1-.45 2.1L8.1 9.9a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.1-.45c.9.3 1.85.6 2.8.7a2 2 0 0 1 1.7 2z"/>',
    briefcase: '<rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>',
    zap: '<path d="M13 2 3 14h9l-1 8 10-12h-9l1-8z"/>',
    file: '<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4M10 9H8M16 13H8M16 17H8"/>',
    chart: '<path d="M3 3v18h18"/><path d="M18 17V9M13 17V5M8 17v-3"/>',
    present: '<path d="M2 3h20M21 3v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V3M7 21l5-5 5 5"/>',
    search: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
    repeat: '<path d="m17 2 4 4-4 4"/><path d="M3 11v-1a4 4 0 0 1 4-4h14M7 22l-4-4 4-4"/><path d="M21 13v1a4 4 0 0 1-4 4H3"/>',
    compass: '<circle cx="12" cy="12" r="10"/><path d="m16.24 7.76-2.12 6.36-6.36 2.12 2.12-6.36z"/>',
    globe: '<circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20M2 12h20"/>',
    layers: '<path d="m12 2 10 5-10 5L2 7z"/><path d="m2 17 10 5 10-5M2 12l10 5 10-5"/>',
    usercheck: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="m16 11 2 2 4-4"/>',
    bulb: '<path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5M9 18h6M10 22h4"/>',
    copy: '<rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>',
    wallet: '<path d="M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1"/><path d="M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4"/>',
    facebook: '<path fill="currentColor" stroke="none" d="M14 8h3V4h-3c-2.8 0-4.5 1.8-4.5 4.6V11H7v4h2.5v9h4v-9h3l.5-4h-3.5V8.9c0-.6.3-.9.5-.9z"/>',
    linkedin: '<path fill="currentColor" stroke="none" d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.5h4V21H3zM9.5 9.5h3.8v1.6h.1c.5-1 1.8-2 3.8-2 4 0 4.8 2.6 4.8 6V21h-4v-5.2c0-1.3 0-2.9-1.8-2.9s-2 1.4-2 2.8V21h-4z"/>',
    messenger: '<path fill="currentColor" stroke="none" d="M12 2C6.4 2 2 6.1 2 11.6c0 2.9 1.2 5.4 3.2 7.1V22l3-1.7c1.2.3 2.5.5 3.8.5 5.6 0 10-4.1 10-9.6S17.6 2 12 2zm1 12.9-2.5-2.7-5 2.7 5.5-5.8 2.6 2.7 4.9-2.7z"/>'
  };
  function icon(name) {
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (P[name] || "") + "</svg>";
  }
  $$("i[data-icon]").forEach(function (el) { el.outerHTML = icon(el.getAttribute("data-icon")); });

  /* ---------- Bind settings into the page ---------- */
  $$("[data-bind]").forEach(function (el) {
    var v = get(el.getAttribute("data-bind"));
    if (typeof v === "string" && v) el.textContent = v;
  });

  var viberHref = "viber://chat?number=" + encodeURIComponent((C.contact && C.contact.viberNumberIntl) || "");
  $$("[data-viber]").forEach(function (a) { a.href = viberHref; });
  // Messenger buttons: shown only when contact.messengerUrl is set
  $$("[data-messenger]").forEach(function (a) {
    var m = C.contact && C.contact.messengerUrl;
    if (isSet(m)) { a.href = m; a.target = "_blank"; a.rel = "noopener"; } else a.remove();
  });
  $$("[data-mailto]").forEach(function (a) {
    var e = C.contact && C.contact.email; if (!e) return;
    var subj = a.getAttribute("data-subject");
    a.href = "mailto:" + e + (subj ? "?subject=" + encodeURIComponent(subj) : "");
    if (!a.textContent.trim()) a.textContent = e;
  });

  // Social links: only show the ones that have been filled in
  var socials = [
    ["facebookInteGreat", "facebook", "InteGreat on Facebook"],
    ["facebookApple", "facebook", "Apple Diaz – AI-Powered Corporate Trainer"],
    ["linkedinInteGreat", "linkedin", "InteGreat on LinkedIn"],
    ["linkedinApple", "linkedin", "Apple Diaz on LinkedIn"]
  ];
  $$("[data-socials]").forEach(function (box) {
    var html = "";
    socials.forEach(function (s) {
      var url = C.social && C.social[s[0]];
      if (isSet(url)) html += '<a href="' + url + '" target="_blank" rel="noopener">' + icon(s[1]) + "<span>" + s[2] + "</span></a>";
    });
    if (html) box.innerHTML = html; else box.style.display = "none";
  });
  $$("[data-social-link]").forEach(function (a) {
    var url = C.social && C.social[a.getAttribute("data-social-link")];
    if (isSet(url)) a.href = url; else a.parentElement && a.parentElement.tagName === "LI" ? a.parentElement.remove() : a.remove();
  });

  var y = $("[data-year]"); if (y) y.textContent = new Date().getFullYear();

  /* ---------- Mobile nav ---------- */
  var toggle = $(".nav-toggle"), nav = $(".nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open);
      toggle.innerHTML = icon(open ? "close" : "menu");
    });
    $$("a", nav).forEach(function (a) { a.addEventListener("click", function () { nav.classList.remove("open"); toggle.innerHTML = icon("menu"); }); });
  }

  /* ---------- Countdown to next batch ---------- */
  var B = C.nextBatch || {};
  var start = B.start ? new Date(B.start).getTime() : NaN;
  function pad(n) { return (n < 10 ? "0" : "") + n; }
  function tick() {
    if (isNaN(start)) return;
    var diff = start - Date.now();
    if (diff <= 0) {
      document.documentElement.classList.add("is-closed");
      $$("[data-countdown] .num").forEach(function (n) { n.textContent = "00"; });
      $$("[data-countdown-text]").forEach(function (n) { n.textContent = "Registration closed"; });
      return false;
    }
    var d = Math.floor(diff / 864e5), h = Math.floor(diff / 36e5) % 24, m = Math.floor(diff / 6e4) % 60, s = Math.floor(diff / 1e3) % 60;
    $$("[data-countdown]").forEach(function (box) {
      var set = function (u, v) { var el = $('[data-u="' + u + '"]', box); if (el) el.textContent = v; };
      set("d", d); set("h", pad(h)); set("m", pad(m)); set("s", pad(s));
    });
    $$("[data-countdown-text]").forEach(function (n) { n.textContent = d + "d " + pad(h) + "h " + pad(m) + "m left"; });
    return true;
  }
  if (tick() !== false && !isNaN(start)) { var iv = setInterval(function () { if (tick() === false) clearInterval(iv); }, 1000); }

  /* ---------- Reveal on scroll ---------- */
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
    }, { rootMargin: "0px 0px -60px 0px" });
    $$(".reveal").forEach(function (el) { io.observe(el); });
  } else { $$(".reveal").forEach(function (el) { el.classList.add("in"); }); }

  /* ---------- Mobile sticky CTA ---------- */
  var sticky = $(".sticky-cta"), hero = $(".hero"), reg = $("#register");
  if (sticky && hero) {
    document.body.classList.add("has-sticky");
    var onScroll = function () {
      var past = hero.getBoundingClientRect().bottom < 0;
      var atForm = reg && reg.getBoundingClientRect().top < window.innerHeight && reg.getBoundingClientRect().bottom > 0;
      sticky.classList.toggle("show", past && !atForm);
    };
    window.addEventListener("scroll", onScroll, { passive: true }); onScroll();
  }

  /* ---------- Floating chat (Viber / Messenger) ---------- */
  (function chat() {
    var ct = C.contact || {};
    var msgr = isSet(ct.messengerUrl) ? ct.messengerUrl : "";
    var wrap = document.createElement("div");
    wrap.className = "chat-fab";
    wrap.innerHTML =
      '<div class="chat-panel" id="chat-panel" role="dialog" aria-label="Chat with us">' +
        '<div class="head"><b>Questions? Let\'s chat.</b><span>We usually reply within the day.</span></div>' +
        '<div class="body">' +
          '<a class="chat-link" data-viber href="' + viberHref + '"><span class="ci" style="background:var(--viber)">' + icon("phone") + '</span><span>Viber · ' + (ct.viberName || "") + '<small>' + (ct.viberDisplay || "") + '</small></span></a>' +
          (msgr ? '<a class="chat-link" href="' + msgr + '" target="_blank" rel="noopener"><span class="ci" style="background:var(--messenger)">' + icon("messenger") + '</span><span>Messenger<small>' + (ct.messengerLabel || 'Message us on Facebook') + '</small></span></a>' : "") +
          (ct.email ? '<a class="chat-link" href="mailto:' + ct.email + '"><span class="ci" style="background:var(--ink)">' + icon("mail") + '</span><span>Email<small>' + ct.email + '</small></span></a>' : "") +
        "</div></div>" +
      '<button class="chat-toggle" aria-expanded="false" aria-controls="chat-panel">' + icon("chat") + '<span class="lbl">Chat with us</span></button>';
    document.body.appendChild(wrap);
    var btn = $(".chat-toggle", wrap), panel = $(".chat-panel", wrap);
    btn.addEventListener("click", function () {
      var open = panel.classList.toggle("open");
      btn.setAttribute("aria-expanded", open);
      btn.innerHTML = icon(open ? "close" : "chat") + '<span class="lbl">' + (open ? "Close" : "Chat with us") + "</span>";
    });
  })();

  /* ---------- Form helpers ---------- */
  function validate(form) {
    var ok = true, first = null;
    $$("[required]", form).forEach(function (inp) {
      var field = inp.closest(".field") || inp.closest(".consent");
      var good;
      if (inp.type === "radio") good = !!form.querySelector('input[name="' + inp.name + '"]:checked');
      else if (inp.type === "checkbox") good = inp.checked;
      else if (inp.type === "email") good = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(inp.value.trim());
      else if (inp.name === "mobile") good = inp.value.replace(/\D/g, "").length >= 10;
      else good = inp.value.trim() !== "";
      if (field) field.classList.toggle("invalid", !good);
      if (!good) { ok = false; first = first || inp; }
    });
    if (first) first.focus();
    return ok;
  }
  function data(form) {
    var o = {}; new FormData(form).forEach(function (v, k) { o[k] = String(v).trim(); }); return o;
  }
  function busy(btn, on, label) {
    if (!btn) return;
    if (on) { btn.dataset.label = btn.innerHTML; btn.disabled = true; btn.innerHTML = label || "Sending…"; }
    else { btn.disabled = false; if (btn.dataset.label) btn.innerHTML = btn.dataset.label; }
  }

  /* ---------- Public run: registration → Google Form ---------- */
  function sendToGoogleForm(d) {
    var g = C.googleForm || {};
    if (!isSet(g.viewUrl)) { console.warn("[AIMS] Google Form not connected yet — set googleForm in config.js"); return Promise.resolve("demo"); }
    var f = g.fields || {}, body = new URLSearchParams(), mapped = 0;
    Object.keys(f).forEach(function (k) { if (isSet(f[k])) { body.append(f[k], d[k] || ""); mapped++; } });
    if (!mapped) { window.open(g.viewUrl, "_blank", "noopener"); return Promise.resolve("opened"); }
    var action = g.viewUrl.replace(/\/viewform.*$/, "/formResponse");
    return fetch(action, { method: "POST", mode: "no-cors", body: body }).then(function () { return "sent"; });
  }

  function renderPayment(box, method) {
    var p = C.payment || {}, html = "";
    var row = function (k, v, copy) { return '<div class="pay-row"><span>' + k + "</span><b>" + v + (copy ? '<button type="button" class="copy" data-copy="' + v + '">Copy</button>' : "") + "</b></div>"; };
    if (method === "Maya") html = "<h4>Pay via Maya</h4>" + row("Account name", p.maya.accountName) + row("Maya number", p.maya.number, true);
    else if (method === "Bank transfer") html = "<h4>Pay via bank transfer</h4>" + row("Bank", p.bank.bankName) + row("Account name", p.bank.accountName) + row("Account number", p.bank.accountNumber, true);
    else html = "<h4>Pay via GCash</h4>" + row("Account name", p.gcash.accountName) + row("GCash number", p.gcash.number, true);
    html += row("Amount", (C.nextBatch && C.nextBatch.price) || "");
    box.innerHTML = html;
    $$(".copy", box).forEach(function (b) {
      b.addEventListener("click", function () {
        var t = b.getAttribute("data-copy").replace(/\s/g, "");
        (navigator.clipboard ? navigator.clipboard.writeText(t) : Promise.reject()).then(function () { b.textContent = "Copied"; setTimeout(function () { b.textContent = "Copy"; }, 1500); }).catch(function () {});
      });
    });
  }

  function hideUnsetPayments(root) {
    var mp = (C.payment || {}).maya || {};
    if (!isSet(mp.number)) {
      $$('[data-method="Maya"], input[value="Maya"]', root).forEach(function (el) {
        var t = el.tagName === "INPUT" ? el.closest("label") : el;
        if (t && t.parentNode) t.parentNode.removeChild(t);
      });
    }
  }
  var regForm = $("#register-form");
  var GF = C.googleForm || {};
  var gfMapped = Object.keys(GF.fields || {}).some(function (k) { return isSet(GF.fields[k]); });
  if (regForm && isSet(GF.viewUrl) && !gfMapped) {
    var panel = document.createElement("div");
    panel.className = "gf-panel";
    panel.innerHTML =
      '<h3>Register in 2 minutes</h3>' +
      '<p class="muted">Fill out our short registration form. It opens in a new tab.</p>' +
      '<a class="btn btn-primary btn-block" href="' + GF.viewUrl + '" target="_blank" rel="noopener">' + icon("file") + ' Open the registration form</a>' +
      '<h3 style="margin-top:30px;font-size:1.25rem">Then pay ' + ((C.nextBatch && C.nextBatch.price) || "") + '</h3>' +
      '<div class="pay-tabs" role="tablist" aria-label="Payment method"><button type="button" data-method="GCash" role="tab">GCash</button><button type="button" data-method="Maya" role="tab">Maya</button><button type="button" data-method="Bank transfer" role="tab">BPI bank transfer</button></div>' +
      '<div class="pay-box"></div>' +
      '<p>Send a screenshot of your payment, with your full name, on Viber to ' + (C.contact.viberName || "") + ' (' + (C.contact.viberDisplay || "") + '). We\'ll email your confirmation and Zoom link once it\'s verified.</p>' +
      '<a class="btn btn-viber btn-block" href="' + viberHref + '">' + icon("phone") + ' Send proof of payment on Viber</a>';
    regForm.parentNode.replaceChild(panel, regForm);
    hideUnsetPayments(panel);
    var tabs = $$(".pay-tabs button", panel), box = $(".pay-box", panel);
    var pick = function (mth) { tabs.forEach(function (t) { t.setAttribute("aria-selected", t.dataset.method === mth); }); renderPayment(box, mth); };
    tabs.forEach(function (t) { t.onclick = function () { pick(t.dataset.method); }; });
    pick("GCash");
    regForm = null;
  }
  if (regForm) {
    regForm.addEventListener("submit", function (e) {
      e.preventDefault();
      var err = $(".form-error", regForm); err.classList.remove("show");
      if (!validate(regForm)) return;
      var d = data(regForm), btn = $('button[type="submit"]', regForm);
      busy(btn, true, "Reserving your seat…");
      sendToGoogleForm(d).then(function () {
        var s = $("#register-success");
        hideUnsetPayments(s);
        $("[data-first-name]", s).textContent = d.fullName.split(" ")[0];
        var tabs = $$(".pay-tabs button", s), box = $(".pay-box", s);
        var choose = function (m) { tabs.forEach(function (t) { t.setAttribute("aria-selected", t.dataset.method === m); }); renderPayment(box, m); };
        tabs.forEach(function (t) { t.onclick = function () { choose(t.dataset.method); }; });
        choose(d.payment || "GCash");
        regForm.style.display = "none"; s.classList.add("show");
        s.scrollIntoView({ behavior: "smooth", block: "start" });
        if (window.gtag) window.gtag("event", "generate_lead", { form: "public_run" });
        if (window.fbq) window.fbq("track", "Lead");
      }).catch(function () {
        busy(btn, false); err.classList.add("show");
      });
    });
  }

  /* ---------- Corporate: 25 Power Words guide ---------- */
  var guideForm = $("#guide-form");
  if (guideForm) {
    guideForm.addEventListener("submit", function (e) {
      e.preventDefault();
      var err = $(".form-error", guideForm); err.classList.remove("show");
      if (!validate(guideForm)) return;
      var d = data(guideForm), btn = $('button[type="submit"]', guideForm);
      var ep = C.leadMagnet && C.leadMagnet.endpoint;
      busy(btn, true, "Sending your guide…");
      var done = function () {
        try { sessionStorage.setItem("aims_first_name", d.name.split(" ")[0]); } catch (x) {}
        if (window.gtag) window.gtag("event", "generate_lead", { form: "power_words" });
        if (window.fbq) window.fbq("track", "Lead");
        location.href = "thank-you.html";
      };
      if (!isSet(ep)) { done(); return; }
      fetch(ep, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          _subject: "New 25 Power Words request — AI Made Simple website",
          _template: "table",
          _captcha: "false",
          Name: d.name, Email: d.email, Company: d.company, Position: d.position,
          "Team size": d.teamSize || "",
          _cc: (C.leadMagnet && C.leadMagnet.cc) || undefined, "Interested in": "AI Made Simple — Exclusive Corporate Run"
        })
      }).then(function (r) { if (!r.ok) throw new Error(r.status); done(); })
        .catch(function () { busy(btn, false); err.classList.add("show"); });
    });
  }

  /* ---------- Discovery call booking ---------- */
  var booking = $("#booking-slot");
  if (booking) {
    if (isSet(C.bookingUrl)) {
      booking.innerHTML = '<iframe class="booking-frame" src="' + C.bookingUrl + '" title="Book a discovery call" loading="lazy"></iframe>' +
        '<p class="center muted" style="margin-top:14px;font-size:.9rem">Calendar not loading? <a href="' + C.bookingUrl + '" target="_blank" rel="noopener">Open the booking page</a>.</p>';
    }
    $$("[data-booking-link]").forEach(function (a) {
      if (isSet(C.bookingUrl)) { a.href = C.bookingUrl; a.target = "_blank"; a.rel = "noopener"; }
    });
  }

  /* ---------- Thank-you page ---------- */
  var dl = $("[data-download]");
  if (dl && C.leadMagnet) { dl.href = C.leadMagnet.downloadUrl; if (/^https?:/.test(dl.href)) { dl.removeAttribute("download"); dl.target = "_blank"; dl.rel = "noopener"; } }
  var nm = $("[data-thank-name]");
  if (nm) { try { var n = sessionStorage.getItem("aims_first_name"); if (n) nm.textContent = ", " + n; } catch (x) {} }
})();
