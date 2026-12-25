/**
 * CiteBadge — Static Academic & Open-Source Badge Generator v3
 * Redesigns the SVG card with presets (Aurora Glow, Minimal Pro, Academic Journal),
 * micro-icons, top metric highlight, brand-tinted profile pills, shield chips in Markdown,
 * and automatic prefers-color-scheme <picture> snippets for README.md.
 */

const THEMES = {
  dark: {
    bg: "#0b101b",
    bg2: "#131c31",
    cardBg: "#162036",
    border: "#2a3958",
    textPrimary: "#f8fafc",
    textSecondary: "#94a3b8",
    accent: "#38bdf8",
    accent2: "#818cf8",
    badgeBg: "#0d1424",
  },
  light: {
    bg: "#ffffff",
    bg2: "#f1f5f9",
    cardBg: "#f8fafc",
    border: "#cbd5e1",
    textPrimary: "#0f172a",
    textSecondary: "#475569",
    accent: "#0284c7",
    accent2: "#4f46e5",
    badgeBg: "#f1f5f9",
  },
};

const PRESETS = {
  aurora: {
    radius: 16,
    boxRadius: 11,
    glowOpacity: 0.34,
    borderGradient: true,
    topBarFull: true,
  },
  minimal: {
    radius: 12,
    boxRadius: 8,
    glowOpacity: 0.08,
    borderGradient: false,
    topBarFull: false,
  },
  journal: {
    radius: 14,
    boxRadius: 9,
    glowOpacity: 0.18,
    borderGradient: true,
    topBarFull: false,
  },
};

const I18N = {
  en: {
    pageTitle: "CiteBadge — Academic & Open-Source SVG/PNG Badge Generator",
    brandSub: "Research × Code",
    socialAria: "Personal links and social networks",
    switchLangAria: "Switch language to Spanish",
    switchLangLabel: "EN",
    heroPill: "100% Client-Side · GitHub · ORCID · OpenAlex · WoS · Scholar",
    heroTitle: "Your scientific & open-source impact in one crisp README badge",
    heroSubtitle:
      'Fetch live public metrics directly from your browser, connect your <strong>OpenAlex</strong>, <strong>Web of Science</strong>, and <strong>Google Scholar</strong> profiles, and export a high-res <code>SVG</code> or <code>PNG</code> ready for your <code>README.md</code>.',
    configHeading: "Profiles & Customization",
    configTag: "Live API",
    githubLabel: "GitHub Username",
    githubPlaceholder: "username",
    orcidLabel: "ORCID iD",
    orcidHint: "Also used to auto-discover your OpenAlex author profile.",
    openalexLabel: "OpenAlex Author ID",
    optionalTag: "(optional)",
    optShort: "(opt.)",
    openalexPlaceholder: "A0000000000 (blank = auto via ORCID)",
    wosLabel: "Web of Science ID",
    scholarLabel: "Google Scholar",
    scholarPlaceholder: "Profile ID or URL",
    fetchBtn: "Fetch Live Metrics",
    fetchingBtn: "Fetching...",
    presetLabel: "Card Style",
    presetAurora: "Aurora Glow",
    presetMinimal: "Minimal Pro",
    presetJournal: "Academic Journal",
    themeLabel: "Badge Theme",
    themeDark: "Dark",
    themeLight: "Light",
    accentLabel: "Accent Color",
    colorPickerAria: "Visual color picker",
    assetPathLabel: "Asset Path",
    highlightTop: "Highlight strongest metric",
    autoThemeSnippet: "README auto dark/light",
    zeroAsNew: 'Show "New" on 0 citations',
    manualSummary: "Manual metric overrides (useful for Google Scholar / WoS)",
    manualName: "Display Name",
    metricRepos: "Repos",
    metricStars: "Stars",
    metricPubs: "Publications",
    metricCites: "Citations",
    previewHeading: "Live Preview",
    statusReady: "Enter your profiles",
    statusFetching: "Querying APIs...",
    statusLive: "Live data (3/3 APIs)",
    statusPartial: (n) => `Partial data (${n}/3 APIs)`,
    statusNoApi: "No API response (use manual override)",
    dlSvg: "Download SVG",
    dlPng: "Download PNG (2x)",
    shareUrl: "Copy Config Link",
    linkCopied: "Link copied!",
    copyError: "Copy failed",
    mdHeader: "Markdown (README.md — badge + shield chips)",
    htmlHeader: "HTML (README.md — centered + auto dark/light)",
    copyBtn: "Copy",
    copiedBtn: "Copied!",
    errGithub: "Please enter a valid GitHub username.",
    errOrcid: "ORCID must match the format 0000-0000-0000-0000.",
    defaultResearcher: "Researcher Name",
    defaultUsername: "username",
    badgeAlt: (user) => `CiteBadge for ${user}`,
    followers: "followers",
    newLabel: "New",
    footerText:
      "Runs 100% in your browser on GitHub Pages. Live metrics from GitHub, ORCID & OpenAlex; profile pills and links for Web of Science & Google Scholar.",
  },
  es: {
    pageTitle: "CiteBadge — Generador de tarjetas SVG/PNG de GitHub, ORCID y OpenAlex",
    brandSub: "Ciencia × Código",
    socialAria: "Enlaces personales y redes sociales",
    switchLangAria: "Cambiar idioma a inglés",
    switchLangLabel: "ES",
    heroPill: "100 % en el navegador · GitHub · ORCID · OpenAlex · WoS · Scholar",
    heroTitle: "Tu impacto científico y open-source en una tarjeta moderna",
    heroSubtitle:
      'Consulta tus métricas públicas en vivo desde el navegador, vincula tus perfiles de <strong>OpenAlex</strong>, <strong>Web of Science</strong> y <strong>Google Scholar</strong>, y exporta el <code>SVG</code> o <code>PNG</code> listo para tu <code>README.md</code>.',
    configHeading: "Perfiles y configuración",
    configTag: "API en vivo",
    githubLabel: "Usuario de GitHub",
    githubPlaceholder: "usuario",
    orcidLabel: "ORCID iD",
    orcidHint: "Se usa también para detectar automáticamente tu perfil en OpenAlex.",
    openalexLabel: "OpenAlex Author ID",
    optionalTag: "(opcional)",
    optShort: "(opc.)",
    openalexPlaceholder: "A0000000000 (vacío = automático vía ORCID)",
    wosLabel: "Web of Science ID",
    scholarLabel: "Google Scholar",
    scholarPlaceholder: "ID o URL del perfil",
    fetchBtn: "Consultar datos en vivo",
    fetchingBtn: "Consultando...",
    presetLabel: "Estilo de tarjeta",
    presetAurora: "Aurora Glow",
    presetMinimal: "Minimal Pro",
    presetJournal: "Academic Journal",
    themeLabel: "Tema de la tarjeta",
    themeDark: "Oscuro",
    themeLight: "Claro",
    accentLabel: "Color de acento",
    colorPickerAria: "Selector visual de color",
    assetPathLabel: "Ruta del asset",
    highlightTop: "Resaltar métrica más alta",
    autoThemeSnippet: "README oscuro/claro auto",
    zeroAsNew: 'Mostrar "New" en 0 citas',
    manualSummary: "Ajuste manual de métricas (útil para Google Scholar / WoS)",
    manualName: "Nombre visible",
    metricRepos: "Repos",
    metricStars: "Estrellas",
    metricPubs: "Publicaciones",
    metricCites: "Citas",
    previewHeading: "Vista previa",
    statusReady: "Ingresa tus perfiles",
    statusFetching: "Consultando APIs...",
    statusLive: "Datos en vivo (3/3 APIs)",
    statusPartial: (n) => `Datos parciales (${n}/3 APIs)`,
    statusNoApi: "Sin respuesta de APIs (usa ajuste manual)",
    dlSvg: "Descargar SVG",
    dlPng: "Descargar PNG (2x)",
    shareUrl: "Copiar enlace de configuración",
    linkCopied: "¡Enlace copiado!",
    copyError: "Error al copiar",
    mdHeader: "Markdown (README.md — tarjeta + chips shield)",
    htmlHeader: "HTML (README.md — centrado + oscuro/claro auto)",
    copyBtn: "Copiar",
    copiedBtn: "¡Copiado!",
    errGithub: "Ingresa un usuario de GitHub válido.",
    errOrcid: "El ORCID debe tener el formato 0000-0000-0000-0000.",
    defaultResearcher: "Nombre del investigador",
    defaultUsername: "usuario",
    badgeAlt: (user) => `CiteBadge de ${user}`,
    followers: "followers",
    newLabel: "New",
    footerText:
      "Funciona 100 % en el navegador sobre GitHub Pages. Datos en vivo desde GitHub, ORCID y OpenAlex; insignias y enlaces para Web of Science y Google Scholar.",
  },
};

const GITHUB_USER_RE = /^[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,37}[a-zA-Z0-9])?$/;
const ORCID_RE = /^\d{4}-\d{4}-\d{4}-\d{3}[\dX]$/;
const HEX_RE = /^[0-9a-fA-F]{6}$/;

const els = {
  langToggle: document.getElementById("lang-toggle"),
  langLabel: document.getElementById("lang-label"),
  form: document.getElementById("badge-form"),
  github: document.getElementById("github-input"),
  orcid: document.getElementById("orcid-input"),
  openalex: document.getElementById("openalex-input"),
  wos: document.getElementById("wos-input"),
  scholar: document.getElementById("scholar-input"),
  preset: document.getElementById("preset-select"),
  theme: document.getElementById("theme-select"),
  accentColor: document.getElementById("accent-color"),
  accentInput: document.getElementById("accent-input"),
  assetPath: document.getElementById("asset-path-input"),
  highlightTop: document.getElementById("highlight-top-toggle"),
  autoTheme: document.getElementById("auto-theme-toggle"),
  zeroAsNew: document.getElementById("zero-label-toggle"),
  fetchBtn: document.getElementById("fetch-btn"),
  fetchBtnText: document.getElementById("fetch-btn-text"),
  error: document.getElementById("form-error"),
  stage: document.getElementById("preview-stage"),
  status: document.getElementById("preview-status"),
  mdCode: document.getElementById("markdown-code"),
  htmlCode: document.getElementById("html-code"),
  dlSvg: document.getElementById("download-svg-btn"),
  dlPng: document.getElementById("download-png-btn"),
  shareUrl: document.getElementById("share-url-btn"),
  shareUrlText: document.getElementById("share-url-text"),
  manual: {
    name: document.getElementById("m-name"),
    repos: document.getElementById("m-repos"),
    stars: document.getElementById("m-stars"),
    pubs: document.getElementById("m-pubs"),
    cites: document.getElementById("m-cites"),
    hindex: document.getElementById("m-hindex"),
  },
};

let currentLang = "en";
let lastStatusState = { key: "statusReady", arg: null, type: "" };

let fetchedData = {
  name: null,
  followers: null,
  repos: null,
  stars: null,
  publications: null,
  citations: null,
  hIndex: null,
  openAlexId: null,
};

let currentSvg = "";
let currentHeight = 186;

/* ==========================================================================
   Internationalization
   ========================================================================== */

function t(key, arg) {
  const dict = I18N[currentLang] || I18N.en;
  const val = dict[key];
  return typeof val === "function" ? val(arg) : val;
}

function applyLanguage(lang) {
  currentLang = lang === "es" ? "es" : "en";
  document.documentElement.lang = currentLang;
  document.title = t("pageTitle");

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (I18N[currentLang][key] !== undefined) el.textContent = t(key);
  });

  document.querySelectorAll("[data-i18n-html]").forEach((el) => {
    const key = el.getAttribute("data-i18n-html");
    if (I18N[currentLang][key] !== undefined) el.innerHTML = t(key);
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
    const key = el.getAttribute("data-i18n-placeholder");
    if (I18N[currentLang][key] !== undefined) el.setAttribute("placeholder", t(key));
  });

  document.querySelectorAll("[data-i18n-aria]").forEach((el) => {
    const key = el.getAttribute("data-i18n-aria");
    if (I18N[currentLang][key] !== undefined) el.setAttribute("aria-label", t(key));
  });

  els.langLabel.textContent = t("switchLangLabel");
  els.langToggle.setAttribute("aria-label", t("switchLangAria"));
  els.fetchBtnText.textContent = els.fetchBtn.disabled ? t("fetchingBtn") : t("fetchBtn");

  setStatus(lastStatusState.key, lastStatusState.type, lastStatusState.arg);
  renderAll();
}

els.langToggle.addEventListener("click", () => {
  applyLanguage(currentLang === "en" ? "es" : "en");
});

/* ==========================================================================
   Utilities & Normalization
   ========================================================================== */

function escapeXml(str) {
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function formatMetric(value, options = {}) {
  if (value === null || value === undefined || value === "") return "—";
  if (typeof value === "string" && isNaN(Number(value))) return value;
  const num = Number(value);
  if (Number.isNaN(num)) return "—";
  if (num === 0 && options.zeroAsNew) return t("newLabel");
  if (num >= 1_000_000) return `${(num / 1_000_000).toFixed(1).replace(/\.0$/, "")}M`;
  if (num >= 1_000) return `${(num / 1_000).toFixed(1).replace(/\.0$/, "")}k`;
  return String(num);
}

function numericMetric(value) {
  if (value === null || value === undefined || value === "") return -1;
  const n = Number(value);
  return Number.isNaN(n) ? -1 : n;
}

function getInitials(name) {
  const parts = String(name || "CB").trim().split(/\s+/).filter(Boolean);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

function truncate(str, maxLen) {
  const s = String(str || "");
  return s.length > maxLen ? `${s.slice(0, maxLen - 1)}…` : s;
}

function parseOpenAlexId(raw) {
  const s = String(raw || "").trim();
  if (!s) return "";
  const m = s.match(/(A\d{5,})/i);
  return m ? m[1].toUpperCase() : s.replace(/^https?:\/\/openalex\.org\//i, "").trim();
}

function parseScholar(raw) {
  const s = String(raw || "").trim();
  if (!s) return { id: "", url: "" };
  try {
    if (s.startsWith("http://") || s.startsWith("https://")) {
      const u = new URL(s);
      const id = u.searchParams.get("user") || "";
      return { id, url: s };
    }
  } catch {
    // Fallback
  }
  return {
    id: s,
    url: `https://scholar.google.com/citations?user=${encodeURIComponent(s)}`,
  };
}

function parseWos(raw) {
  const s = String(raw || "").trim();
  if (!s) return { id: "", url: "" };
  if (s.startsWith("http://") || s.startsWith("https://")) {
    const m = s.match(/record\/([^/?#]+)/i);
    return { id: m ? m[1] : "Web of Science", url: s };
  }
  return {
    id: s,
    url: `https://www.webofscience.com/wos/author/record/${encodeURIComponent(s)}`,
  };
}

function setStatus(key, type = "", arg = null) {
  lastStatusState = { key, type, arg };
  els.status.textContent = t(key, arg);
  els.status.className = "status-tag" + (type ? ` ${type}` : "");
}

/* ==========================================================================
   Public API Queries
   ========================================================================== */

async function fetchJson(url, headers = {}) {
  const res = await fetch(url, { headers });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json();
}

async function fetchAllMetrics(github, orcid, openAlexRaw) {
  const oaId = parseOpenAlexId(openAlexRaw);
  const openAlexUrl = oaId
    ? `https://api.openalex.org/authors/${encodeURIComponent(oaId)}`
    : `https://api.openalex.org/authors/https://orcid.org/${encodeURIComponent(orcid)}`;

  const [ghUserRes, ghReposRes, orcidRes, openAlexRes] = await Promise.allSettled([
    fetchJson(`https://api.github.com/users/${encodeURIComponent(github)}`, {
      Accept: "application/vnd.github+json",
    }),
    fetchJson(
      `https://api.github.com/users/${encodeURIComponent(github)}/repos?per_page=100&type=owner&sort=updated`,
      { Accept: "application/vnd.github+json" }
    ),
    fetchJson(`https://pub.orcid.org/v3.0/${encodeURIComponent(orcid)}/works`, {
      Accept: "application/json",
    }),
    fetchJson(openAlexUrl, { Accept: "application/json" }),
  ]);

  const ghUser = ghUserRes.status === "fulfilled" ? ghUserRes.value : null;
  const ghRepos = ghReposRes.status === "fulfilled" ? ghReposRes.value : null;
  const orcidData = orcidRes.status === "fulfilled" ? orcidRes.value : null;
  const openAlex = openAlexRes.status === "fulfilled" ? openAlexRes.value : null;

  const totalStars = Array.isArray(ghRepos)
    ? ghRepos.reduce((sum, r) => sum + (Number(r.stargazers_count) || 0), 0)
    : null;

  const orcidCount = Array.isArray(orcidData?.group) ? orcidData.group.length : null;
  const resolvedOaId = openAlex?.id ? parseOpenAlexId(openAlex.id) : oaId || null;

  fetchedData = {
    name: openAlex?.display_name || ghUser?.name || ghUser?.login || github,
    followers: typeof ghUser?.followers === "number" ? ghUser.followers : null,
    repos: typeof ghUser?.public_repos === "number" ? ghUser.public_repos : null,
    stars: totalStars,
    publications:
      orcidCount !== null
        ? orcidCount
        : typeof openAlex?.works_count === "number"
          ? openAlex.works_count
          : null,
    citations: typeof openAlex?.cited_by_count === "number" ? openAlex.cited_by_count : null,
    hIndex:
      typeof openAlex?.summary_stats?.h_index === "number"
        ? openAlex.summary_stats.h_index
        : null,
    openAlexId: resolvedOaId,
  };

  const okCount = [ghUser, orcidData, openAlex].filter(Boolean).length;
  if (okCount === 3) {
    setStatus("statusLive", "ok");
  } else if (okCount > 0) {
    setStatus("statusPartial", "warn", okCount);
  } else {
    setStatus("statusNoApi", "warn");
  }
}

/* ==========================================================================
   SVG Icons & Card Renderer
   ========================================================================== */

function metricIconSvg(key, color) {
  switch (key) {
    case "repos":
      return `<path d="M3 7.5A1.5 1.5 0 0 1 4.5 6h3l1.5 1.5h5.5A1.5 1.5 0 0 1 16 9v5.5a1.5 1.5 0 0 1-1.5 1.5h-10A1.5 1.5 0 0 1 3 14.5v-7Z" fill="none" stroke="${color}" stroke-width="1.4" stroke-linejoin="round"/>`;
    case "stars":
      return `<path d="m9.5 3.3 1.85 3.75 4.14.6-3 2.92.71 4.13-3.71-1.95-3.71 1.95.71-4.13-3-2.92 4.14-.6L9.5 3.3Z" fill="none" stroke="${color}" stroke-width="1.4" stroke-linejoin="round"/>`;
    case "pubs":
      return `<path d="M5.5 3.5h7l2.5 2.5v9.5a1 1 0 0 1-1 1h-8.5a1 1 0 0 1-1-1v-11a1 1 0 0 1 1-1Z" fill="none" stroke="${color}" stroke-width="1.4" stroke-linejoin="round"/><path d="M7.5 10h4M7.5 12.8h3" stroke="${color}" stroke-width="1.3" stroke-linecap="round"/>`;
    case "cites":
      return `<path d="M5.2 7.2h3.1v3.2c0 1.8-1 2.9-2.7 3.4M11.7 7.2h3.1v3.2c0 1.8-1 2.9-2.7 3.4" fill="none" stroke="${color}" stroke-width="1.4" stroke-linecap="round"/>`;
    default:
      return `<path d="M4 15v-4M9.5 15V7M15 15v-6" fill="none" stroke="${color}" stroke-width="1.6" stroke-linecap="round"/>`;
  }
}

function getFormState() {
  const github = els.github.value.trim();
  const orcid = els.orcid.value.trim().toUpperCase();
  const openalex = parseOpenAlexId(els.openalex.value);
  const wos = parseWos(els.wos.value);
  const scholar = parseScholar(els.scholar.value);
  const preset = PRESETS[els.preset.value] ? els.preset.value : "aurora";
  const theme = els.theme.value === "light" ? "light" : "dark";
  const rawAccent = els.accentInput.value.trim().replace(/^#/, "");
  const accent = HEX_RE.test(rawAccent) ? rawAccent.toLowerCase() : "";
  const assetPath = els.assetPath.value.trim() || "./assets/citebadge.svg";

  return {
    github,
    orcid,
    openalex,
    wos,
    scholar,
    preset,
    theme,
    accent,
    assetPath,
    highlightTop: els.highlightTop.checked,
    autoTheme: els.autoTheme.checked,
    zeroAsNew: els.zeroAsNew.checked,
  };
}

function buildSvg(state, overrideTheme = null) {
  const activeTheme = overrideTheme || state.theme;
  const palette = { ...(THEMES[activeTheme] || THEMES.dark) };
  const preset = PRESETS[state.preset] || PRESETS.aurora;
  if (state.accent) {
    palette.accent = `#${state.accent}`;
  }

  const pick = (manualEl, fetchedVal) => {
    const v = manualEl.value.trim();
    return v !== "" ? v : fetchedVal;
  };

  const displayName = pick(
    els.manual.name,
    fetchedData.name || state.github || t("defaultResearcher")
  );

  const rawMetrics = [
    { key: "repos", label: "Repos", raw: pick(els.manual.repos, fetchedData.repos) },
    { key: "stars", label: "Stars", raw: pick(els.manual.stars, fetchedData.stars) },
    { key: "pubs", label: "Publications", raw: pick(els.manual.pubs, fetchedData.publications) },
    { key: "cites", label: "Citations", raw: pick(els.manual.cites, fetchedData.citations), isCites: true },
    { key: "hindex", label: "h-index", raw: pick(els.manual.hindex, fetchedData.hIndex) },
  ];

  const maxVal = Math.max(...rawMetrics.map((m) => numericMetric(m.raw)));
  const metrics = rawMetrics.map((m) => {
    const num = numericMetric(m.raw);
    const isTop = state.highlightTop && maxVal > 0 && num === maxVal;
    return {
      ...m,
      value: formatMetric(m.raw, { zeroAsNew: m.isCites && state.zeroAsNew }),
      isTop,
    };
  });

  const extraPills = [];
  const oaId = state.openalex || fetchedData.openAlexId;
  if (oaId) {
    extraPills.push({
      label: `OpenAlex · ${oaId}`,
      dot: "#38bdf8",
      bg: activeTheme === "dark" ? "rgba(56,189,248,0.10)" : "rgba(2,132,199,0.08)",
      stroke: activeTheme === "dark" ? "rgba(56,189,248,0.32)" : "rgba(2,132,199,0.28)",
    });
  }
  if (state.wos.id) {
    extraPills.push({
      label: `WoS · ${truncate(state.wos.id, 16)}`,
      dot: "#8b5cf6",
      bg: activeTheme === "dark" ? "rgba(139,92,246,0.12)" : "rgba(124,58,237,0.08)",
      stroke: activeTheme === "dark" ? "rgba(139,92,246,0.35)" : "rgba(124,58,237,0.28)",
    });
  }
  if (state.scholar.url) {
    extraPills.push({
      label: "Google Scholar",
      dot: "#4285f4",
      bg: activeTheme === "dark" ? "rgba(66,133,244,0.12)" : "rgba(66,133,244,0.08)",
      stroke: activeTheme === "dark" ? "rgba(66,133,244,0.35)" : "rgba(66,133,244,0.28)",
    });
  }

  const width = 580;
  const hasExtraRow = extraPills.length > 0;
  const height = hasExtraRow ? 218 : 186;
  currentHeight = height;

  const padX = 20;
  const gap = 8;
  const boxWidth = (width - padX * 2 - gap * (metrics.length - 1)) / metrics.length;
  const boxY = 90;
  const boxHeight = 68;

  const safeName = escapeXml(truncate(displayName, 34));
  const safeGithub = escapeXml(state.github || t("defaultUsername"));
  const safeOrcid = escapeXml(state.orcid || "0000-0000-0000-0000");
  const initials = escapeXml(
    state.github || fetchedData.name || els.manual.name.value.trim()
      ? getInitials(displayName)
      : "CB"
  );
  const followersText =
    fetchedData.followers !== null
      ? ` · ${escapeXml(formatMetric(fetchedData.followers))} ${t("followers")}`
      : "";

  const metricBoxes = metrics
    .map((m, i) => {
      const x = padX + i * (boxWidth + gap);
      const fill = m.isTop
        ? activeTheme === "dark"
          ? "rgba(56,189,248,0.13)"
          : "rgba(2,132,199,0.09)"
        : palette.cardBg;
      const stroke = m.isTop ? palette.accent : palette.border;
      const strokeW = m.isTop ? "1.35" : "1";
      const valColor = m.isTop ? palette.accent : palette.textPrimary;
      const iconColor = m.isTop ? palette.accent : palette.textSecondary;

      return `
    <g transform="translate(${x.toFixed(1)}, ${boxY})">
      <rect width="${boxWidth.toFixed(1)}" height="${boxHeight}" rx="${preset.boxRadius}" fill="${fill}" stroke="${stroke}" stroke-width="${strokeW}" />
      <g transform="translate(${(boxWidth / 2 - 9.5).toFixed(1)}, 8)">
        ${metricIconSvg(m.key, iconColor)}
      </g>
      <text x="${(boxWidth / 2).toFixed(1)}" y="41" text-anchor="middle" fill="${valColor}" font-size="17.5" font-weight="800">${escapeXml(m.value)}</text>
      <text x="${(boxWidth / 2).toFixed(1)}" y="57.5" text-anchor="middle" fill="${palette.textSecondary}" font-size="10.2" font-weight="600">${escapeXml(m.label)}</text>
    </g>`;
    })
    .join("");

  let pillCursorX = padX;
  const extraPillsSvg = extraPills
    .map((pill) => {
      const pillW = Math.min(205, Math.max(112, pill.label.length * 6.4 + 30));
      const x = pillCursorX;
      pillCursorX += pillW + 8;
      return `
    <g transform="translate(${x.toFixed(1)}, 168)">
      <rect width="${pillW.toFixed(1)}" height="24" rx="12" fill="${pill.bg}" stroke="${pill.stroke}" stroke-width="1" />
      <circle cx="12.5" cy="12" r="4" fill="${pill.dot}" />
      <text x="23" y="15.8" fill="${palette.textPrimary}" font-size="10" font-weight="600" opacity="0.92">${escapeXml(pill.label)}</text>
    </g>`;
    })
    .join("");

  const topBarWidth = preset.topBarFull ? width - 2 : 112;
  const topBarX = preset.topBarFull ? 1 : 22;
  const strokeMain = preset.borderGradient ? "url(#cb-border)" : palette.border;
  const footerSources = ["GitHub", "ORCID", "OpenAlex"];
  if (state.wos.id) footerSources.push("WoS");
  if (state.scholar.url) footerSources.push("Scholar");

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" aria-label="CiteBadge — ${safeName}">
  <title>CiteBadge — ${safeName}</title>
  <defs>
    <linearGradient id="cb-bg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="${palette.bg}" />
      <stop offset="100%" stop-color="${palette.bg2}" />
    </linearGradient>
    <linearGradient id="cb-border" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="${palette.accent}" stop-opacity="0.7" />
      <stop offset="50%" stop-color="${palette.accent2}" stop-opacity="0.45" />
      <stop offset="100%" stop-color="${palette.border}" stop-opacity="1" />
    </linearGradient>
    <radialGradient id="cb-glow" cx="85%" cy="12%" r="55%">
      <stop offset="0%" stop-color="${palette.accent}" stop-opacity="${preset.glowOpacity}" />
      <stop offset="100%" stop-color="${palette.bg}" stop-opacity="0" />
    </radialGradient>
    <style>
      text { font-family: "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif; }
    </style>
  </defs>

  <rect x="0.75" y="0.75" width="${width - 1.5}" height="${height - 1.5}" rx="${preset.radius}" fill="url(#cb-bg)" stroke="${strokeMain}" stroke-width="1.25" />
  <rect x="0.75" y="0.75" width="${width - 1.5}" height="${height - 1.5}" rx="${preset.radius}" fill="url(#cb-glow)" />
  <rect x="${topBarX}" y="0.75" width="${topBarWidth}" height="3.2" rx="1.6" fill="url(#cb-border)" />

  <circle cx="44" cy="48" r="21" fill="${palette.cardBg}" stroke="${palette.accent}" stroke-width="1.75" />
  <text x="44" y="53.5" text-anchor="middle" fill="${palette.accent}" font-size="14.5" font-weight="800">${initials}</text>

  <text x="77" y="42" fill="${palette.textPrimary}" font-size="16.5" font-weight="800">${safeName}</text>
  <text x="77" y="61" fill="${palette.textSecondary}" font-size="11.5" font-weight="500">@${safeGithub}${followersText}</text>

  <g transform="translate(${width - 182}, 29)">
    <rect width="162" height="25" rx="12.5" fill="rgba(166,206,57,0.10)" stroke="rgba(166,206,57,0.35)" stroke-width="1" />
    <circle cx="13.5" cy="12.5" r="4" fill="#a6ce39" />
    <text x="24" y="16.3" fill="${palette.textPrimary}" font-size="10.5" font-weight="600">${safeOrcid}</text>
  </g>
  ${metricBoxes}
  ${extraPillsSvg}

  <text x="${width - 20}" y="${height - 10}" text-anchor="end" fill="${palette.textSecondary}" font-size="9.5" font-weight="500" opacity="0.78">${escapeXml(footerSources.join(" · "))} — CiteBadge</text>
</svg>`;
}

function shieldChipMd(label, colorHex, url) {
  const safeLabel = encodeURIComponent(label.replace(/-/g, "--"));
  return `[![${label}](https://img.shields.io/badge/-${safeLabel}-${colorHex}?style=flat-square)](${url})`;
}

function renderAll() {
  const state = getFormState();
  currentSvg = buildSvg(state);
  els.stage.innerHTML = currentSvg;

  const alt = t("badgeAlt", state.github || t("defaultUsername"));
  const orcidUrl = `https://orcid.org/${state.orcid || "0000-0000-0000-0000"}`;
  const oaId = state.openalex || fetchedData.openAlexId;

  const chips = [shieldChipMd("ORCID", "a6ce39", orcidUrl)];
  const htmlLinks = [
    `<a href="${orcidUrl}" target="_blank" rel="noopener noreferrer">ORCID</a>`,
  ];

  if (oaId) {
    const oaUrl = `https://openalex.org/${oaId}`;
    chips.push(shieldChipMd(`OpenAlex·${oaId}`, "0284c7", oaUrl));
    htmlLinks.push(`<a href="${oaUrl}" target="_blank" rel="noopener noreferrer">OpenAlex</a>`);
  }
  if (state.wos.url) {
    chips.push(shieldChipMd(`WoS·${state.wos.id}`, "5e33bf", state.wos.url));
    htmlLinks.push(
      `<a href="${state.wos.url}" target="_blank" rel="noopener noreferrer">Web of Science</a>`
    );
  }
  if (state.scholar.url) {
    chips.push(shieldChipMd("Google Scholar", "4285f4", state.scholar.url));
    htmlLinks.push(
      `<a href="${state.scholar.url}" target="_blank" rel="noopener noreferrer">Google Scholar</a>`
    );
  }

  els.mdCode.textContent =
    `[![${alt}](${state.assetPath})](${orcidUrl})\n\n` + chips.join(" ");

  if (state.autoTheme) {
    const darkAsset = state.assetPath.replace(/\.svg$/i, "-dark.svg");
    const lightAsset = state.assetPath.replace(/\.svg$/i, "-light.svg");
    els.htmlCode.textContent =
      `<p align="center">\n  <a href="${orcidUrl}" target="_blank" rel="noopener noreferrer">\n` +
      `    <picture>\n` +
      `      <source media="(prefers-color-scheme: dark)" srcset="${darkAsset}" />\n` +
      `      <source media="(prefers-color-scheme: light)" srcset="${lightAsset}" />\n` +
      `      <img src="${state.assetPath}" alt="${alt}" width="580" />\n` +
      `    </picture>\n  </a>\n  <br />\n  ${htmlLinks.join(" · ")}\n</p>`;
  } else {
    els.htmlCode.textContent =
      `<p align="center">\n  <a href="${orcidUrl}" target="_blank" rel="noopener noreferrer">\n` +
      `    <img src="${state.assetPath}" alt="${alt}" width="580" />\n  </a>\n  <br />\n  ${htmlLinks.join(" · ")}\n</p>`;
  }
}

/* ==========================================================================
   Downloads & Share Link
   ========================================================================== */

function triggerDownload(blob, filename) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

els.dlSvg.addEventListener("click", () => {
  const blob = new Blob([currentSvg], { type: "image/svg+xml;charset=utf-8" });
  triggerDownload(blob, "citebadge.svg");
});

els.dlPng.addEventListener("click", () => {
  const svgBlob = new Blob([currentSvg], { type: "image/svg+xml;charset=utf-8" });
  const url = URL.createObjectURL(svgBlob);
  const img = new Image();
  img.onload = () => {
    const scale = 2;
    const canvas = document.createElement("canvas");
    canvas.width = 580 * scale;
    canvas.height = currentHeight * scale;
    const ctx = canvas.getContext("2d");
    ctx.scale(scale, scale);
    ctx.drawImage(img, 0, 0);
    URL.revokeObjectURL(url);
    canvas.toBlob((pngBlob) => {
      if (pngBlob) triggerDownload(pngBlob, "citebadge.png");
    }, "image/png");
  };
  img.src = url;
});

els.shareUrl.addEventListener("click", async () => {
  const state = getFormState();
  const params = new URLSearchParams();
  if (state.github) params.set("github", state.github);
  if (state.orcid) params.set("orcid", state.orcid);
  if (state.preset !== "aurora") params.set("preset", state.preset);
  if (state.theme !== "dark") params.set("theme", state.theme);
  if (state.accent) params.set("accent", state.accent);
  if (state.openalex) params.set("openalex", state.openalex);
  if (state.wos.id) params.set("wos", state.wos.id);
  if (state.scholar.id) params.set("scholar", state.scholar.id);
  if (currentLang !== "en") params.set("lang", currentLang);

  const query = params.toString();
  const shareable = `${window.location.origin}${window.location.pathname}${query ? `?${query}` : ""}`;
  try {
    await navigator.clipboard.writeText(shareable);
    els.shareUrlText.textContent = t("linkCopied");
    setTimeout(() => (els.shareUrlText.textContent = t("shareUrl")), 1600);
  } catch {
    els.shareUrlText.textContent = t("copyError");
    setTimeout(() => (els.shareUrlText.textContent = t("shareUrl")), 1600);
  }
});

/* ==========================================================================
   Events & Init
   ========================================================================== */

async function handleFetch(e) {
  if (e) e.preventDefault();
  const state = getFormState();

  if (!GITHUB_USER_RE.test(state.github)) {
    els.error.textContent = t("errGithub");
    els.error.hidden = false;
    return;
  }
  if (!ORCID_RE.test(state.orcid)) {
    els.error.textContent = t("errOrcid");
    els.error.hidden = false;
    return;
  }

  els.error.hidden = true;
  els.fetchBtn.disabled = true;
  els.fetchBtnText.textContent = t("fetchingBtn");
  setStatus("statusFetching");

  try {
    await fetchAllMetrics(state.github, state.orcid, state.openalex);
  } finally {
    els.fetchBtn.disabled = false;
    els.fetchBtnText.textContent = t("fetchBtn");
    renderAll();
  }
}

els.form.addEventListener("submit", handleFetch);

els.accentColor.addEventListener("input", () => {
  els.accentInput.value = els.accentColor.value.replace(/^#/, "");
  renderAll();
});

els.accentInput.addEventListener("input", () => {
  const val = els.accentInput.value.trim().replace(/^#/, "");
  if (HEX_RE.test(val)) els.accentColor.value = `#${val}`;
  renderAll();
});

[
  els.preset,
  els.theme,
  els.assetPath,
  els.highlightTop,
  els.autoTheme,
  els.zeroAsNew,
  els.github,
  els.orcid,
  els.openalex,
  els.wos,
  els.scholar,
  ...Object.values(els.manual),
].forEach((el) => {
  el.addEventListener("input", renderAll);
  el.addEventListener("change", renderAll);
});

document.querySelectorAll(".copy-btn").forEach((btn) => {
  btn.addEventListener("click", async () => {
    const target = document.getElementById(btn.dataset.target);
    if (!target) return;
    try {
      await navigator.clipboard.writeText(target.textContent);
      btn.textContent = t("copiedBtn");
      setTimeout(() => (btn.textContent = t("copyBtn")), 1600);
    } catch {
      btn.textContent = "Error";
      setTimeout(() => (btn.textContent = t("copyBtn")), 1600);
    }
  });
});

(function initFromQuery() {
  const params = new URLSearchParams(window.location.search);
  if (params.get("github")) els.github.value = params.get("github");
  if (params.get("orcid")) els.orcid.value = params.get("orcid");
  if (params.get("openalex")) els.openalex.value = params.get("openalex");
  if (params.get("wos")) els.wos.value = params.get("wos");
  if (params.get("scholar")) els.scholar.value = params.get("scholar");
  if (params.get("preset") && PRESETS[params.get("preset")]) els.preset.value = params.get("preset");
  if (params.get("theme") === "light") els.theme.value = "light";

  const accent = (params.get("accent") || "").replace(/^#/, "");
  if (HEX_RE.test(accent)) {
    els.accentInput.value = accent;
    els.accentColor.value = `#${accent}`;
  }

  const urlLang = params.get("lang");
  applyLanguage(urlLang === "es" ? "es" : "en");

  if (GITHUB_USER_RE.test(els.github.value.trim()) && ORCID_RE.test(els.orcid.value.trim().toUpperCase())) {
    handleFetch();
  }
})();
