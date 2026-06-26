/* @ds-bundle: {"format":3,"namespace":"ClaudeDesignSystem_e7d3d7","components":[],"sourceHashes":{"backend/server.js":"4a61658f0e4a","ui_kits/marketing-site/App.jsx":"caaabd822fab","ui_kits/marketing-site/Contact.jsx":"697ae4d2cf47","ui_kits/marketing-site/Core.jsx":"83dad60e4918","ui_kits/marketing-site/CtaBand.jsx":"c3977f7112b2","ui_kits/marketing-site/Footer.jsx":"3d399f693711","ui_kits/marketing-site/Hero.jsx":"a35a8eaffe92","ui_kits/marketing-site/HowItWorks.jsx":"691faf2cafd0","ui_kits/marketing-site/Pricing.jsx":"eb8c0b903e0f","ui_kits/marketing-site/Services.jsx":"58cd7c520132","ui_kits/marketing-site/Testimonials.jsx":"42792c17aa58","ui_kits/marketing-site/TopNav.jsx":"0990e48f0a29","ui_kits/marketing-site/WhatYouGet.jsx":"fe68e51f7878"},"inlinedExternals":[],"unexposedExports":[]} */

(() => {

const __ds_ns = (window.ClaudeDesignSystem_e7d3d7 = window.ClaudeDesignSystem_e7d3d7 || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// backend/server.js
try { (() => {
// Tech Wizards — Contact API Server
// Node.js + Express + Nodemailer
// Usage: node server.js

require('dotenv').config();
const express = require('express');
const nodemailer = require('nodemailer');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 3000;

// ── Middleware ────────────────────────────────────────────────────────────────
app.use(express.json({
  limit: '10kb'
}));
app.use(express.urlencoded({
  extended: true
}));

// Serve the website (rename tw-offline.html → index.html in the same folder)
app.use(express.static(path.join(__dirname, 'public')));

// Basic rate limiting (in-memory, resets on restart)
const requests = new Map();
function rateLimit(ip) {
  const now = Date.now();
  const windowMs = 60 * 1000; // 1 minute
  const maxReqs = 5;
  const entry = requests.get(ip) || {
    count: 0,
    start: now
  };
  if (now - entry.start > windowMs) {
    entry.count = 0;
    entry.start = now;
  }
  entry.count++;
  requests.set(ip, entry);
  return entry.count <= maxReqs;
}

// ── Mailer ────────────────────────────────────────────────────────────────────
const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: parseInt(process.env.SMTP_PORT || '587'),
  secure: process.env.SMTP_PORT === '465',
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS
  }
});

// ── POST /api/contact ─────────────────────────────────────────────────────────
app.post('/api/contact', async (req, res) => {
  const ip = req.headers['x-forwarded-for'] || req.socket.remoteAddress || 'unknown';

  // Rate limit
  if (!rateLimit(ip)) {
    return res.status(429).json({
      ok: false,
      error: 'Too many requests. Please wait a moment.'
    });
  }
  const {
    name,
    email,
    phone,
    message,
    service = 'General Enquiry',
    source = 'contact_form',
    url = '',
    timestamp = new Date().toISOString(),
    // honeypot — bots fill this in
    website: honeypot
  } = req.body;

  // Honeypot spam check
  if (honeypot) {
    return res.status(200).json({
      ok: true
    }); // silently discard
  }

  // Validate required fields
  const errors = [];
  if (!name || name.trim().length < 2) errors.push('Name is required.');
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.push('Valid email is required.');
  if (!phone || phone.trim().length < 6) errors.push('Phone number is required.');
  if (!message && source === 'contact_form') errors.push('Message is required.');
  if (errors.length) {
    return res.status(400).json({
      ok: false,
      errors
    });
  }

  // Build email body
  const subject = `New Website Enquiry — ${service}`;
  const textBody = `
New enquiry received via Tech Wizards website.

──────────────────────────────
SERVICE CATEGORY
${service}

──────────────────────────────
CONTACT DETAILS
Name:   ${name}
Email:  ${email}
Phone:  ${phone}

──────────────────────────────
MESSAGE / ANSWERS
${message || '(none)'}

──────────────────────────────
METADATA
Source:    ${source}
Page URL:  ${url}
Timestamp: ${timestamp}
IP:        ${ip}
  `.trim();
  const htmlBody = `
<!DOCTYPE html>
<html>
<head><meta charset="utf-8"></head>
<body style="font-family:Arial,sans-serif;max-width:600px;margin:0 auto;color:#222">
  <div style="background:linear-gradient(135deg,#7b5cff,#e85cc4);padding:24px 28px;border-radius:12px 12px 0 0">
    <h1 style="color:#fff;margin:0;font-size:22px">New Website Enquiry</h1>
    <p style="color:rgba(255,255,255,.8);margin:6px 0 0;font-size:14px">Tech Wizards · techwizards.co.nz</p>
  </div>
  <div style="background:#f9f9fc;padding:24px 28px;border:1px solid #e5e5f0;border-top:none;border-radius:0 0 12px 12px">

    <div style="background:#fff;border:1px solid #ebebf5;border-radius:8px;padding:16px 20px;margin-bottom:16px">
      <div style="font-size:11px;color:#888;text-transform:uppercase;letter-spacing:1px;margin-bottom:6px">Service Category</div>
      <div style="font-size:16px;font-weight:700;color:#7b5cff">${service}</div>
    </div>

    <div style="background:#fff;border:1px solid #ebebf5;border-radius:8px;padding:16px 20px;margin-bottom:16px">
      <div style="font-size:11px;color:#888;text-transform:uppercase;letter-spacing:1px;margin-bottom:10px">Contact Details</div>
      <table style="width:100%;border-collapse:collapse">
        <tr><td style="padding:4px 0;color:#666;width:60px">Name</td><td style="padding:4px 0;font-weight:600">${name}</td></tr>
        <tr><td style="padding:4px 0;color:#666">Email</td><td style="padding:4px 0"><a href="mailto:${email}" style="color:#7b5cff">${email}</a></td></tr>
        <tr><td style="padding:4px 0;color:#666">Phone</td><td style="padding:4px 0"><a href="tel:${phone.replace(/\s/g, '')}" style="color:#7b5cff">${phone}</a></td></tr>
      </table>
    </div>

    ${message ? `
    <div style="background:#fff;border:1px solid #ebebf5;border-radius:8px;padding:16px 20px;margin-bottom:16px">
      <div style="font-size:11px;color:#888;text-transform:uppercase;letter-spacing:1px;margin-bottom:10px">Message / Answers</div>
      <div style="white-space:pre-wrap;font-size:14px;line-height:1.6;color:#444">${message.replace(/</g, '&lt;')}</div>
    </div>` : ''}

    <div style="font-size:12px;color:#aaa;margin-top:16px">
      Source: ${source} &nbsp;·&nbsp; ${timestamp}<br>
      ${url ? `Page: <a href="${url}" style="color:#aaa">${url}</a>` : ''}
    </div>
  </div>
</body>
</html>
  `.trim();
  try {
    await transporter.sendMail({
      from: `"Tech Wizards Website" <${process.env.SMTP_USER}>`,
      to: process.env.NOTIFY_EMAIL || 'info@techwizards.co.nz',
      replyTo: email,
      subject,
      text: textBody,
      html: htmlBody
    });
    console.log(`[${new Date().toISOString()}] Enquiry sent — ${service} from ${name} <${email}>`);
    return res.json({
      ok: true,
      message: 'Enquiry sent successfully.'
    });
  } catch (err) {
    console.error('Mail error:', err.message);
    return res.status(500).json({
      ok: false,
      error: 'Failed to send email. Please try again or call us on 022 393 0789.'
    });
  }
});

// Health check
app.get('/api/health', (req, res) => res.json({
  ok: true,
  uptime: process.uptime()
}));

// Fallback — serve index.html for client-side routing
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'), err => {
    if (err) res.status(404).send('Not found');
  });
});
app.listen(PORT, () => {
  console.log(`Tech Wizards API running on http://localhost:${PORT}`);
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "backend/server.js", error: String((e && e.message) || e) }); }

// ui_kits/marketing-site/App.jsx
try { (() => {
// App shell — routes between Home / Services / Pricing / Contact.

function App() {
  const [page, setPage] = React.useState("home");
  useLucide();
  React.useEffect(() => {
    window.scrollTo(0, 0);
  }, [page]);
  const go = p => setPage(p);
  const contact = () => setPage("contact");
  return /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(TopNav, {
    page: page,
    onNavigate: go,
    onSummon: contact
  }), page === "home" && /*#__PURE__*/React.createElement("main", null, /*#__PURE__*/React.createElement(Hero, {
    onSummon: contact,
    onNavigate: go
  }), /*#__PURE__*/React.createElement(WhatYouGet, null), /*#__PURE__*/React.createElement(Services, null), /*#__PURE__*/React.createElement(HowItWorks, null), /*#__PURE__*/React.createElement(Testimonials, null), /*#__PURE__*/React.createElement(CtaBand, {
    onSummon: contact
  })), page === "services" && /*#__PURE__*/React.createElement("main", null, /*#__PURE__*/React.createElement(Services, {
    full: true
  }), /*#__PURE__*/React.createElement(HowItWorks, null), /*#__PURE__*/React.createElement(CtaBand, {
    onSummon: contact
  })), page === "pricing" && /*#__PURE__*/React.createElement("main", null, /*#__PURE__*/React.createElement(Pricing, {
    onSummon: contact
  }), /*#__PURE__*/React.createElement(Testimonials, null), /*#__PURE__*/React.createElement(CtaBand, {
    onSummon: contact
  })), page === "contact" && /*#__PURE__*/React.createElement("main", null, /*#__PURE__*/React.createElement(Contact, null)), /*#__PURE__*/React.createElement(Footer, {
    onNavigate: go
  }));
}
ReactDOM.createRoot(document.getElementById("root")).render(/*#__PURE__*/React.createElement(App, null));
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/marketing-site/App.jsx", error: String((e && e.message) || e) }); }

// ui_kits/marketing-site/Contact.jsx
try { (() => {
// Contact — enquiry form + contact details. Business-focused copy.

function Contact() {
  const [sent, setSent] = React.useState(false);
  const submit = e => {
    e.preventDefault();
    setSent(true);
  };
  return /*#__PURE__*/React.createElement("section", {
    className: "section"
  }, /*#__PURE__*/React.createElement("div", {
    className: "container"
  }, /*#__PURE__*/React.createElement("div", {
    className: "section-head",
    style: {
      marginBottom: 40
    }
  }, /*#__PURE__*/React.createElement(Eyebrow, null, "Get in touch"), /*#__PURE__*/React.createElement("h2", {
    className: "h2"
  }, "Let's talk technology."), /*#__PURE__*/React.createElement("p", {
    className: "lead",
    style: {
      marginTop: 14
    }
  }, "Tell us what you're looking to achieve and we'll be in touch within one business day. No obligation, just a friendly conversation.")), /*#__PURE__*/React.createElement("div", {
    className: "contact-grid"
  }, /*#__PURE__*/React.createElement("div", {
    className: "contact-form"
  }, !sent ? /*#__PURE__*/React.createElement("form", {
    onSubmit: submit
  }, /*#__PURE__*/React.createElement("div", {
    className: "field-row"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("label", {
    className: "field-label"
  }, "First name ", /*#__PURE__*/React.createElement("span", {
    className: "req"
  }, "*")), /*#__PURE__*/React.createElement("input", {
    className: "input",
    required: true,
    placeholder: "Jamie"
  })), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("label", {
    className: "field-label"
  }, "Last name ", /*#__PURE__*/React.createElement("span", {
    className: "req"
  }, "*")), /*#__PURE__*/React.createElement("input", {
    className: "input",
    required: true,
    placeholder: "Wright"
  }))), /*#__PURE__*/React.createElement("div", {
    className: "field-row"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("label", {
    className: "field-label"
  }, "Phone ", /*#__PURE__*/React.createElement("span", {
    className: "req"
  }, "*")), /*#__PURE__*/React.createElement("input", {
    className: "input",
    required: true,
    placeholder: "022 555 0199"
  })), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("label", {
    className: "field-label"
  }, "Email ", /*#__PURE__*/React.createElement("span", {
    className: "req"
  }, "*")), /*#__PURE__*/React.createElement("input", {
    className: "input",
    type: "email",
    required: true,
    placeholder: "you@company.co.nz"
  }))), /*#__PURE__*/React.createElement("label", {
    className: "field-label"
  }, "Business or organisation"), /*#__PURE__*/React.createElement("input", {
    className: "input",
    placeholder: "Your business name (optional)"
  }), /*#__PURE__*/React.createElement("label", {
    className: "field-label"
  }, "How can we help? ", /*#__PURE__*/React.createElement("span", {
    className: "req"
  }, "*")), /*#__PURE__*/React.createElement("textarea", {
    className: "textarea",
    required: true,
    placeholder: "I'm looking for help with my website / AI tools / cybersecurity / tech support..."
  }), /*#__PURE__*/React.createElement("label", {
    className: "check-row"
  }, /*#__PURE__*/React.createElement("input", {
    type: "checkbox",
    required: true
  }), /*#__PURE__*/React.createElement("span", null, "I agree to the Tech Wizards Terms & Conditions.")), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 22
    }
  }, /*#__PURE__*/React.createElement(Button, {
    type: "submit",
    variant: "violet",
    size: "lg"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "send"
  }), "Send enquiry"))) : /*#__PURE__*/React.createElement("div", {
    className: "form-sent"
  }, /*#__PURE__*/React.createElement("div", {
    className: "sent-ic"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "check-circle"
  })), /*#__PURE__*/React.createElement("h3", {
    className: "h3",
    style: {
      color: "var(--text)"
    }
  }, "We'll be in touch soon!"), /*#__PURE__*/React.createElement("p", {
    className: "body",
    style: {
      marginTop: 10
    }
  }, "Thanks \u2014 we've received your enquiry and will respond within one business day."), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 22
    }
  }, /*#__PURE__*/React.createElement(Button, {
    variant: "glass",
    onClick: () => setSent(false)
  }, "Send another enquiry")))), /*#__PURE__*/React.createElement("aside", {
    className: "contact-aside"
  }, /*#__PURE__*/React.createElement(Sparkles, null), /*#__PURE__*/React.createElement("img", {
    className: "feather-mark",
    src: FEATHER,
    alt: "",
    style: {
      width: 150,
      right: "-12px",
      bottom: "-10px"
    }
  }), /*#__PURE__*/React.createElement("div", {
    className: "ca-inner"
  }, /*#__PURE__*/React.createElement("h3", {
    className: "h3",
    style: {
      color: "#fff"
    }
  }, "Prefer to reach out directly?"), /*#__PURE__*/React.createElement("p", {
    className: "ca-sub"
  }, "We're friendly, local, and happy to have a conversation."), /*#__PURE__*/React.createElement("div", {
    className: "ca-item"
  }, /*#__PURE__*/React.createElement("span", {
    className: "ca-ic"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "phone"
  })), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "ca-k"
  }, "Call or text"), /*#__PURE__*/React.createElement("div", {
    className: "ca-v"
  }, "022 393 0789"))), /*#__PURE__*/React.createElement("div", {
    className: "ca-item"
  }, /*#__PURE__*/React.createElement("span", {
    className: "ca-ic"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "mail"
  })), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "ca-k"
  }, "Email"), /*#__PURE__*/React.createElement("div", {
    className: "ca-v"
  }, "info@techwizards.co.nz"))), /*#__PURE__*/React.createElement("div", {
    className: "ca-item"
  }, /*#__PURE__*/React.createElement("span", {
    className: "ca-ic"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "map-pin"
  })), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "ca-k"
  }, "On-site coverage"), /*#__PURE__*/React.createElement("div", {
    className: "ca-v"
  }, "Greater Wellington Region"))), /*#__PURE__*/React.createElement("div", {
    className: "ca-item"
  }, /*#__PURE__*/React.createElement("span", {
    className: "ca-ic"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "wifi"
  })), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "ca-k"
  }, "Remote support"), /*#__PURE__*/React.createElement("div", {
    className: "ca-v"
  }, "Available NZ-wide"))))))));
}
Object.assign(window, {
  Contact
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/marketing-site/Contact.jsx", error: String((e && e.message) || e) }); }

// ui_kits/marketing-site/Core.jsx
try { (() => {
// Shared primitives (v2): Brand (real logo), Button (pills), Icon, Stars, Eyebrow, Sparkles.

const LOGO_WHITE = "../../assets/tw-logo-white.png"; // for dark surfaces
const LOGO_DARK = "../../assets/tw-logo-dark.png"; // for light surfaces
const NEBULA = "../../assets/tw-nebula.jpg";
const FEATHER = "../../assets/tw-feather.webp";
function useLucide() {
  React.useEffect(() => {
    if (window.lucide) window.lucide.createIcons();
  });
}
function Icon({
  name,
  className
}) {
  return /*#__PURE__*/React.createElement("i", {
    "data-lucide": name,
    className: className
  });
}

// Brand lockup — the real Tech Wizards logo (hat + wordmark).
function Brand({
  onClick,
  height = 30,
  light
}) {
  return /*#__PURE__*/React.createElement("a", {
    className: "brand",
    onClick: e => {
      e.preventDefault();
      onClick && onClick();
    },
    href: "#"
  }, /*#__PURE__*/React.createElement("img", {
    src: light ? LOGO_DARK : LOGO_WHITE,
    alt: "Tech Wizards",
    style: {
      height
    }
  }));
}

// variant: white | violet | glass | ghost
function Button({
  variant = "white",
  size,
  children,
  onClick,
  href,
  type
}) {
  const cls = `btn btn-${variant}${size ? " btn-" + size : ""}`;
  if (href) return /*#__PURE__*/React.createElement("a", {
    className: cls,
    href: href
  }, children);
  return /*#__PURE__*/React.createElement("button", {
    className: cls,
    onClick: onClick,
    type: type || "button"
  }, children);
}
function Stars({
  n = 5
}) {
  return /*#__PURE__*/React.createElement("span", {
    className: "stars",
    "aria-label": n + " out of 5"
  }, "★".repeat(n));
}
function Eyebrow({
  children
}) {
  return /*#__PURE__*/React.createElement("p", {
    className: "eyebrow"
  }, /*#__PURE__*/React.createElement("span", {
    className: "dot"
  }), children);
}

// Twinkling sparkles layer (use inside a position:relative dark band).
function Sparkles({
  pts
}) {
  const def = pts || [{
    top: "16%",
    left: "12%",
    s: 16
  }, {
    top: "30%",
    left: "82%",
    s: 11
  }, {
    top: "62%",
    left: "8%",
    s: 13
  }, {
    top: "72%",
    left: "88%",
    s: 15
  }, {
    top: "22%",
    left: "50%",
    s: 9
  }, {
    top: "84%",
    left: "40%",
    s: 10
  }];
  return /*#__PURE__*/React.createElement("div", {
    className: "orbs"
  }, def.map((p, i) => /*#__PURE__*/React.createElement("span", {
    key: i,
    className: "spk",
    style: {
      top: p.top,
      left: p.left,
      fontSize: p.s,
      animationDelay: i * .5 + "s"
    }
  }, "\u2726")));
}
Object.assign(window, {
  LOGO_WHITE,
  LOGO_DARK,
  NEBULA,
  FEATHER,
  useLucide,
  Icon,
  Brand,
  Button,
  Stars,
  Eyebrow,
  Sparkles
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/marketing-site/Core.jsx", error: String((e && e.message) || e) }); }

// ui_kits/marketing-site/CtaBand.jsx
try { (() => {
// CTA band — aurora aurora background, business-focused messaging.

function CtaBand({
  onSummon
}) {
  return /*#__PURE__*/React.createElement("section", {
    className: "section-sm"
  }, /*#__PURE__*/React.createElement("div", {
    className: "container"
  }, /*#__PURE__*/React.createElement("div", {
    className: "cta-band"
  }, /*#__PURE__*/React.createElement(Sparkles, null), /*#__PURE__*/React.createElement("div", {
    className: "inner"
  }, /*#__PURE__*/React.createElement("h2", {
    className: "h2"
  }, "Ready to upgrade your technology?"), /*#__PURE__*/React.createElement("p", null, "From website design to AI automation \u2014 let's talk about what technology can do for your business."), /*#__PURE__*/React.createElement("div", {
    className: "hero-cta",
    style: {
      marginTop: 32
    }
  }, /*#__PURE__*/React.createElement(Button, {
    variant: "white",
    size: "lg",
    onClick: onSummon
  }, "Book a free consultation", /*#__PURE__*/React.createElement("span", {
    className: "btn-pulse-ic"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "arrow-up-right"
  }))), /*#__PURE__*/React.createElement(Button, {
    variant: "glass",
    size: "lg",
    onClick: onSummon
  }, "022 393 0789"))))));
}
Object.assign(window, {
  CtaBand
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/marketing-site/CtaBand.jsx", error: String((e && e.message) || e) }); }

// ui_kits/marketing-site/Footer.jsx
try { (() => {
// Footer — dark aurora footer, business-focused links and tagline.

function Footer({
  onNavigate
}) {
  const cols = [{
    h: "Services",
    links: ["Website Design", "AI Consulting", "Cybersecurity", "Business Technology", "Technical Support"]
  }, {
    h: "Company",
    links: ["About us", "Client reviews", "Pricing", "Privacy policy"]
  }, {
    h: "Contact",
    links: ["022 393 0789", "info@techwizards.co.nz", "Greater Wellington", "Remote support NZ-wide"]
  }];
  return /*#__PURE__*/React.createElement("footer", {
    className: "footer"
  }, /*#__PURE__*/React.createElement(Sparkles, null), /*#__PURE__*/React.createElement("img", {
    className: "feather-mark",
    src: FEATHER,
    alt: "",
    style: {
      width: 180,
      right: "32px",
      top: "28px"
    }
  }), /*#__PURE__*/React.createElement("div", {
    className: "container"
  }, /*#__PURE__*/React.createElement("div", {
    className: "footer-top"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(Brand, {
    onClick: () => onNavigate && onNavigate("home"),
    height: 28
  }), /*#__PURE__*/React.createElement("p", {
    className: "footer-tag"
  }, "Technology solutions for Wellington businesses and individuals. Professional, friendly, and results-driven.")), cols.map(c => /*#__PURE__*/React.createElement("div", {
    className: "footer-col",
    key: c.h
  }, /*#__PURE__*/React.createElement("h4", null, c.h), c.links.map(l => /*#__PURE__*/React.createElement("a", {
    key: l,
    href: "#"
  }, l))))), /*#__PURE__*/React.createElement("div", {
    className: "footer-bottom"
  }, /*#__PURE__*/React.createElement("span", null, "\xA9 2026 Tech Wizards \xB7 Wellington, NZ"), /*#__PURE__*/React.createElement("span", null, "Modern technology solutions \xB7 techwizards.co.nz"))));
}
Object.assign(window, {
  Footer
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/marketing-site/Footer.jsx", error: String((e && e.message) || e) }); }

// ui_kits/marketing-site/Hero.jsx
try { (() => {
// Hero — centered aurora hero + glass stat bar. Repositioned as tech solutions company.

function Hero({
  onSummon,
  onNavigate
}) {
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("header", {
    className: "hero"
  }, /*#__PURE__*/React.createElement(Sparkles, null), /*#__PURE__*/React.createElement("div", {
    className: "container hero-inner"
  }, /*#__PURE__*/React.createElement(Eyebrow, null, "Wellington technology solutions"), /*#__PURE__*/React.createElement("h1", {
    className: "h1"
  }, "Smarter technology", /*#__PURE__*/React.createElement("br", null), /*#__PURE__*/React.createElement("span", {
    className: "grad-text"
  }, "for your business.")), /*#__PURE__*/React.createElement("p", {
    className: "hero-sub"
  }, "Website design, AI integration, cybersecurity, and ongoing tech support \u2014 Tech Wizards helps Wellington businesses and individuals get more from their technology."), /*#__PURE__*/React.createElement("div", {
    className: "hero-cta"
  }, /*#__PURE__*/React.createElement(Button, {
    variant: "white",
    size: "lg",
    onClick: onSummon
  }, "Get a free consultation", /*#__PURE__*/React.createElement("span", {
    className: "btn-pulse-ic"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "arrow-up-right"
  }))), /*#__PURE__*/React.createElement(Button, {
    variant: "glass",
    size: "lg",
    onClick: () => onNavigate("services")
  }, "Explore services")))), /*#__PURE__*/React.createElement("div", {
    className: "container",
    style: {
      marginTop: -36,
      position: "relative",
      zIndex: 5
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "statbar"
  }, /*#__PURE__*/React.createElement("div", {
    className: "stat"
  }, /*#__PURE__*/React.createElement("div", {
    className: "stat-k"
  }, "Client rating"), /*#__PURE__*/React.createElement("div", {
    className: "stat-v"
  }, "5.0 ", /*#__PURE__*/React.createElement("span", {
    className: "stars"
  }, "\u2605\u2605\u2605\u2605\u2605"))), /*#__PURE__*/React.createElement("div", {
    className: "stat"
  }, /*#__PURE__*/React.createElement("div", {
    className: "stat-k"
  }, "Remote support"), /*#__PURE__*/React.createElement("div", {
    className: "stat-v"
  }, "NZ-wide")), /*#__PURE__*/React.createElement("div", {
    className: "stat"
  }, /*#__PURE__*/React.createElement("div", {
    className: "stat-k"
  }, "On-site coverage"), /*#__PURE__*/React.createElement("div", {
    className: "stat-v"
  }, "Greater Wellington")), /*#__PURE__*/React.createElement("div", {
    className: "stat"
  }, /*#__PURE__*/React.createElement("div", {
    className: "stat-k"
  }, "Services"), /*#__PURE__*/React.createElement("div", {
    className: "stat-v"
  }, "Websites \xB7 AI \xB7 Security")))));
}
Object.assign(window, {
  Hero
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/marketing-site/Hero.jsx", error: String((e && e.message) || e) }); }

// ui_kits/marketing-site/HowItWorks.jsx
try { (() => {
// How it works — three ways to engage.

function HowItWorks() {
  const ways = [{
    ic: "laptop-2",
    title: "Business consulting",
    body: "We work with you to understand your goals and implement the right technology — websites, AI, security, and more."
  }, {
    ic: "wifi",
    title: "Remote support",
    body: "Fast, secure remote assistance available to businesses and individuals anywhere in New Zealand."
  }, {
    ic: "map-pin",
    title: "On-site Wellington",
    body: "In-person project delivery and support across the Greater Wellington region."
  }];
  return /*#__PURE__*/React.createElement("section", {
    className: "section-sm"
  }, /*#__PURE__*/React.createElement("div", {
    className: "container"
  }, /*#__PURE__*/React.createElement("div", {
    className: "section-head center"
  }, /*#__PURE__*/React.createElement(Eyebrow, null, "How we work with you"), /*#__PURE__*/React.createElement("h2", {
    className: "h2"
  }, "Flexible, around your needs.")), /*#__PURE__*/React.createElement("div", {
    className: "how-grid",
    style: {
      marginTop: 48
    }
  }, ways.map(w => /*#__PURE__*/React.createElement("div", {
    className: "how-card",
    key: w.title
  }, /*#__PURE__*/React.createElement("div", {
    className: "how-ic"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: w.ic
  })), /*#__PURE__*/React.createElement("h3", null, w.title), /*#__PURE__*/React.createElement("p", null, w.body))))));
}
Object.assign(window, {
  HowItWorks
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/marketing-site/HowItWorks.jsx", error: String((e && e.message) || e) }); }

// ui_kits/marketing-site/Pricing.jsx
try { (() => {
// Pricing — three tiers aligned with new service priorities.
// Prices are illustrative — replace with actuals.

const TIERS = [{
  name: "Remote Support",
  price: "$49",
  per: "/session",
  desc: "Quick, expert help available anywhere in New Zealand.",
  feats: ["Secure screen-share support", "Software & email troubleshooting", "Account & security help", "Available NZ-wide"],
  cta: "Book a session",
  variant: "secondary"
}, {
  name: "Business Solutions",
  price: "Custom",
  per: "",
  desc: "Websites, AI integration, cybersecurity, and technology projects.",
  featured: true,
  badge: "Most requested",
  feats: ["Website design & development", "AI integration & automation", "Cybersecurity review & setup", "Microsoft 365 & cloud services", "Ongoing technology support"],
  cta: "Get a free consultation",
  variant: "white"
}, {
  name: "On-site Support",
  price: "$89",
  per: "/visit",
  desc: "In-person support and project delivery across Wellington.",
  feats: ["On-site diagnosis & troubleshooting", "Device setup & migration", "Network & wifi solutions", "Small business technology support"],
  cta: "Book a visit",
  variant: "secondary"
}];
function Pricing({
  onSummon
}) {
  return /*#__PURE__*/React.createElement("section", {
    className: "section"
  }, /*#__PURE__*/React.createElement("div", {
    className: "container"
  }, /*#__PURE__*/React.createElement("div", {
    className: "section-head center"
  }, /*#__PURE__*/React.createElement(Eyebrow, null, "Transparent pricing"), /*#__PURE__*/React.createElement("h2", {
    className: "h2"
  }, "Straightforward pricing,", /*#__PURE__*/React.createElement("br", null), "no surprises.")), /*#__PURE__*/React.createElement("div", {
    className: "price-grid",
    style: {
      marginTop: 48
    }
  }, TIERS.map(t => /*#__PURE__*/React.createElement("div", {
    className: "tier" + (t.featured ? " featured" : ""),
    key: t.name
  }, /*#__PURE__*/React.createElement("div", {
    className: "tier-name"
  }, t.name, t.badge && /*#__PURE__*/React.createElement("span", {
    className: "tier-badge"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "star"
  }), t.badge)), /*#__PURE__*/React.createElement("div", {
    className: "tier-price"
  }, t.price, /*#__PURE__*/React.createElement("span", {
    className: "tier-per"
  }, t.per)), /*#__PURE__*/React.createElement("p", {
    className: "tier-desc"
  }, t.desc), /*#__PURE__*/React.createElement(Button, {
    variant: t.featured ? "violet" : "secondary",
    onClick: onSummon
  }, t.cta), /*#__PURE__*/React.createElement("ul", null, t.feats.map(f => /*#__PURE__*/React.createElement("li", {
    key: f
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "check"
  }), f)))))), /*#__PURE__*/React.createElement("p", {
    className: "price-note"
  }, "Support pricing shown is per session. Project and consulting work is quoted individually \u2014 contact us for a free conversation.")));
}
Object.assign(window, {
  Pricing,
  TIERS
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/marketing-site/Pricing.jsx", error: String((e && e.message) || e) }); }

// ui_kits/marketing-site/Services.jsx
try { (() => {
// Services — five service areas in priority order (Website, AI, Cybersecurity, Business Tech, Support).
// Shows top 3 on homepage, all 5 on services page.

const SERVICES = [{
  ic: "monitor",
  title: "Website Design & Development",
  blurb: "Modern, professional websites that attract customers and grow your business.",
  items: ["Custom design & development", "Mobile responsive & fast", "SEO-ready from day one", "Content management systems", "Ongoing support & updates"]
}, {
  ic: "cpu",
  title: "AI Consulting & Automation",
  blurb: "Practical AI tools that save time, reduce repetitive work, and improve productivity.",
  items: ["Workflow automation", "AI chatbots & assistants", "Microsoft Copilot setup", "Business process improvement", "AI tool integration & training"]
}, {
  ic: "shield-check",
  title: "Cybersecurity & Protection",
  blurb: "Straightforward security that protects your business and gives you confidence.",
  items: ["Multi-factor authentication", "Email security & phishing protection", "Microsoft 365 security", "Backup strategies & recovery", "Security reviews & guidance"]
}, {
  ic: "briefcase",
  title: "Business Technology Solutions",
  blurb: "The right tools and platforms to help your business work smarter.",
  items: ["Microsoft 365 & Google Workspace", "Cloud solutions & migration", "Remote work setup", "Productivity consulting", "Ongoing technology strategy"]
}, {
  ic: "wrench",
  title: "Technical Support",
  blurb: "Reliable, friendly support for devices, software, and day-to-day tech issues.",
  items: ["Computer troubleshooting", "Remote assistance (NZ-wide)", "Device setup & migration", "Software & email support", "Virus & malware removal"]
}];
function ServiceCard({
  s
}) {
  return /*#__PURE__*/React.createElement("div", {
    className: "svc-card"
  }, /*#__PURE__*/React.createElement("div", {
    className: "svc-ic"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: s.ic
  })), /*#__PURE__*/React.createElement("h3", null, s.title), /*#__PURE__*/React.createElement("p", null, s.blurb), /*#__PURE__*/React.createElement("ul", {
    className: "svc-list"
  }, s.items.map(it => /*#__PURE__*/React.createElement("li", {
    key: it
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "check"
  }), it))));
}
function Services({
  full
}) {
  const shown = full ? SERVICES : SERVICES.slice(0, 3);
  return /*#__PURE__*/React.createElement("section", {
    className: "section"
  }, /*#__PURE__*/React.createElement("div", {
    className: "container"
  }, /*#__PURE__*/React.createElement("div", {
    className: "section-head center"
  }, /*#__PURE__*/React.createElement(Eyebrow, null, "What we do"), /*#__PURE__*/React.createElement("h2", {
    className: "h2"
  }, "Technology solutions that work."), /*#__PURE__*/React.createElement("p", {
    className: "lead",
    style: {
      marginTop: 18
    }
  }, "From websites and AI to cybersecurity and ongoing support \u2014 professional, friendly, and results-focused.")), /*#__PURE__*/React.createElement("div", {
    className: "grid-3",
    style: {
      marginTop: 56
    }
  }, shown.map(s => /*#__PURE__*/React.createElement(ServiceCard, {
    key: s.title,
    s: s
  })))));
}
Object.assign(window, {
  Services,
  ServiceCard,
  SERVICES
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/marketing-site/Services.jsx", error: String((e && e.message) || e) }); }

// ui_kits/marketing-site/Testimonials.jsx
try { (() => {
// Testimonials — real 5-star reviews from techwizards.co.nz.

const REVIEWS = [{
  q: "Arrived on time, understood and solved all my computer issues in a timely manner. Plan on using again.",
  who: "Verified client",
  meta: "Tech support",
  av: "R"
}, {
  q: "Half a dozen issues a competitor called 'too technical'. Arrived on time, fixed everything quickly. Will hire again. A++",
  who: "Small business owner",
  meta: "Business support",
  av: "B"
}, {
  q: "Cleaned up my old Mac and freed up heaps of space so I could finally update everything. Sorted my email issues too. Thank you!",
  who: "Verified client",
  meta: "Device optimisation",
  av: "M"
}, {
  q: "Professional and personable. Great patience and expertise. I thoroughly recommend this service.",
  who: "Verified client",
  meta: "Device repair",
  av: "J"
}, {
  q: "Fantastic knowledge and great service at a very reasonable price. Highly recommended. 10 out of 10.",
  who: "Verified client",
  meta: "General support",
  av: "S"
}, {
  q: "Exceptional service during my wifi installation — efficient and thorough, everything running perfectly before leaving.",
  who: "Verified client",
  meta: "Network setup",
  av: "K"
}];
function Testimonials() {
  return /*#__PURE__*/React.createElement("section", {
    className: "section"
  }, /*#__PURE__*/React.createElement("div", {
    className: "container"
  }, /*#__PURE__*/React.createElement("div", {
    className: "section-head center"
  }, /*#__PURE__*/React.createElement(Eyebrow, null, "Client reviews"), /*#__PURE__*/React.createElement("h2", {
    className: "h2"
  }, "Trusted by Wellington businesses and individuals."), /*#__PURE__*/React.createElement("p", {
    className: "lead",
    style: {
      marginTop: 16
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "stars",
    style: {
      fontSize: 17
    }
  }, "\u2605\u2605\u2605\u2605\u2605"), "\xA0\xA0A perfect 5.0 across every client review.")), /*#__PURE__*/React.createElement("div", {
    className: "tst-grid",
    style: {
      marginTop: 52
    }
  }, REVIEWS.map((r, i) => /*#__PURE__*/React.createElement("div", {
    className: "tst-card",
    key: i
  }, /*#__PURE__*/React.createElement(Stars, null), /*#__PURE__*/React.createElement("p", {
    className: "tst-quote"
  }, "\u201C", r.q, "\u201D"), /*#__PURE__*/React.createElement("div", {
    className: "tst-who"
  }, /*#__PURE__*/React.createElement("div", {
    className: "tst-av"
  }, r.av), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "tst-nm"
  }, r.who), /*#__PURE__*/React.createElement("div", {
    className: "tst-meta"
  }, r.meta))))))));
}
Object.assign(window, {
  Testimonials,
  REVIEWS
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/marketing-site/Testimonials.jsx", error: String((e && e.message) || e) }); }

// ui_kits/marketing-site/TopNav.jsx
try { (() => {
// Top nav — glassy, centered menu, white pill CTA. Business-focused labels.

function TopNav({
  page,
  onNavigate,
  onSummon
}) {
  const items = [{
    id: "home",
    label: "Home"
  }, {
    id: "services",
    label: "Services"
  }, {
    id: "pricing",
    label: "Pricing"
  }, {
    id: "contact",
    label: "Contact"
  }];
  return /*#__PURE__*/React.createElement("nav", {
    className: "nav"
  }, /*#__PURE__*/React.createElement("div", {
    className: "container"
  }, /*#__PURE__*/React.createElement(Brand, {
    onClick: () => onNavigate("home"),
    height: 28
  }), /*#__PURE__*/React.createElement("div", {
    className: "nav-menu"
  }, items.map(it => /*#__PURE__*/React.createElement("button", {
    key: it.id,
    className: "nav-link" + (page === it.id ? " active" : ""),
    onClick: () => onNavigate(it.id)
  }, it.label))), /*#__PURE__*/React.createElement("div", {
    className: "nav-right"
  }, /*#__PURE__*/React.createElement("a", {
    className: "nav-phone",
    href: "tel:0223930789"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "phone"
  }), "022 393 0789"), /*#__PURE__*/React.createElement(Button, {
    variant: "white",
    size: "sm",
    onClick: onSummon
  }, "Get in touch"))));
}
Object.assign(window, {
  TopNav
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/marketing-site/TopNav.jsx", error: String((e && e.message) || e) }); }

// ui_kits/marketing-site/WhatYouGet.jsx
try { (() => {
// "What you get" — four key differentiators (Profico-style numbered glass cards).

function WhatYouGet() {
  const cards = [{
    ic: "globe",
    t: "Websites that win business",
    b: "A professional online presence that looks great, loads fast, and turns visitors into customers."
  }, {
    ic: "cpu",
    t: "AI that saves you time",
    b: "Practical automation and AI tools that cut repetitive work so you can focus on what matters."
  }, {
    ic: "shield-check",
    t: "Security you can trust",
    b: "Clear, straightforward protection for your accounts, data, and devices — no fear tactics, just good practice."
  }, {
    ic: "headphones",
    t: "Expert support, always",
    b: "Friendly, knowledgeable help from people who understand your business and speak plain English."
  }];
  return /*#__PURE__*/React.createElement("section", {
    className: "section"
  }, /*#__PURE__*/React.createElement("div", {
    className: "container"
  }, /*#__PURE__*/React.createElement("div", {
    className: "feature-strap"
  }, /*#__PURE__*/React.createElement("div", {
    className: "section-head"
  }, /*#__PURE__*/React.createElement(Eyebrow, null, "Why clients choose us"), /*#__PURE__*/React.createElement("h2", {
    className: "h2"
  }, "What you get with", /*#__PURE__*/React.createElement("br", null), "Tech Wizards.")), /*#__PURE__*/React.createElement("p", {
    className: "body",
    style: {
      maxWidth: "34ch"
    }
  }, "A perfect 5.0 across every client review \u2014 here's what keeps Wellington businesses coming back.")), /*#__PURE__*/React.createElement("div", {
    className: "num-grid"
  }, cards.map((c, i) => /*#__PURE__*/React.createElement("div", {
    className: "num-card",
    key: c.t
  }, /*#__PURE__*/React.createElement("div", {
    className: "nc-ic"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: c.ic
  })), /*#__PURE__*/React.createElement("h4", null, c.t), /*#__PURE__*/React.createElement("p", null, c.b), /*#__PURE__*/React.createElement("span", {
    className: "nc-num"
  }, "0", i + 1))))));
}
Object.assign(window, {
  WhatYouGet
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/marketing-site/WhatYouGet.jsx", error: String((e && e.message) || e) }); }

})();
