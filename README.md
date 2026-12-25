<div align="center">

# CiteBadge

**Generate modern, downloadable SVG & PNG (2x) profile cards for your GitHub `README.md` combining live open-source and academic metrics.**

[![Live Demo](https://img.shields.io/badge/Live%20Demo-GitHub%20Pages-38bdf8?style=for-the-badge&logo=githubpages&logoColor=white)](https://diegol117.github.io/cite-badge-github/)
[![Zero Backend](https://img.shields.io/badge/Backend-100%25%20Client--Side-34d399?style=for-the-badge)](https://github.com/diegol117/cite-badge-github)
[![Languages](https://img.shields.io/badge/UI-EN%20%7C%20ES-818cf8?style=for-the-badge)](https://diegol117.github.io/cite-badge-github/)

[Live App](https://diegol117.github.io/cite-badge-github/) · [Features](#-features) · [Embed in README](#-how-to-embed-in-your-readmemd) · [URL Parameters](#-url-query-parameters) · [Deploy](#-deploy-on-github-pages)

</div>

---

## ✨ Features

- **Live Client-Side APIs (Zero Backend):** Fetches public data directly from the browser using:
  - **GitHub API** — Public repositories, total stars (across up to 100 owned repos), and followers.
  - **ORCID API** — Verified publications count.
  - **OpenAlex API** — Citations, `h-index`, and automatic author discovery via ORCID (or manual Author ID).
- **Academic Profile Pills & Links:** Adds brand-tinted badges and clickable links for **ORCID**, **OpenAlex**, **Web of Science**, and **Google Scholar**.
- **3 Built-in Card Presets:** Switch between **Aurora Glow**, **Minimal Pro**, and **Academic Journal**, each with **Dark** and **Light** themes plus custom hex accent colors.
- **Smart Metric Controls:**
  - Automatically highlight your strongest metric.
  - Optional `"New"` label when citations are `0`.
  - Manual override fields for custom metrics (ideal for Google Scholar or Web of Science figures).
- **Ready-to-Use Exports & Snippets:**
  - Download crisp **SVG** or high-resolution **PNG (2x)**.
  - Copy Markdown snippets with `shields.io` profile chips.
  - Copy centered HTML `<picture>` snippets with automatic `prefers-color-scheme` (dark/light) switching.
  - Share pre-filled configurations via URL parameters.
- **Bilingual & SEO-Ready:** Defaults to English with an instant `EN` / `ES` switcher, custom `favicon.svg`, Open Graph / Twitter metadata, JSON-LD structured data, `robots.txt`, and `sitemap.xml`.

---

## 🚀 How to Embed in Your `README.md`

### 1. Export and upload your badge
1. Open [**CiteBadge**](https://diegol117.github.io/cite-badge-github/), enter your GitHub username, ORCID iD, and optional academic IDs.
2. Click **Fetch Live Metrics** and customize the style, theme, and accent color.
3. Click **Download SVG** and upload `citebadge.svg` to your repository (for example, inside `./assets/citebadge.svg`).

### 2. Paste the snippet into `README.md`

**Option A — Markdown with profile chips**
```markdown
[![CiteBadge for your-username](./assets/citebadge.svg)](https://orcid.org/0000-0000-0000-0000)

[![ORCID](https://img.shields.io/badge/-ORCID-a6ce39?style=flat-square)](https://orcid.org/0000-0000-0000-0000)
[![OpenAlex](https://img.shields.io/badge/-OpenAlex-0284c7?style=flat-square)](https://openalex.org/)
[![Google Scholar](https://img.shields.io/badge/-Google%20Scholar-4285f4?style=flat-square)](https://scholar.google.com/)
```

**Option B — Centered HTML with automatic Dark / Light mode**  
*(Upload both `citebadge-dark.svg` and `citebadge-light.svg` to `./assets/`)*
```html
<p align="center">
  <a href="[https://orcid.org/0000-0000-0000-0000](https://orcid.org/0000-0000-0000-0000)" target="_blank" rel="noopener noreferrer">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="./assets/citebadge-dark.svg" />
      <source media="(prefers-color-scheme: light)" srcset="./assets/citebadge-light.svg" />
      <img src="./assets/citebadge.svg" alt="CiteBadge" width="580" />
    </picture>
  </a>
</p>
```

---

## 🔗 URL Query Parameters

You can pre-populate CiteBadge and trigger an automatic live fetch by passing query parameters in the URL:

| Parameter | Description | Example |
| :--- | :--- | :--- |
| `github` | GitHub username | `diegol117` |
| `orcid` | ORCID iD (`0000-0000-0000-0000`) | `0009-0003-5912-0066` |
| `openalex` | OpenAlex Author ID (optional; auto via ORCID if omitted) | `A5023888391` |
| `wos` | Web of Science ResearcherID | `PQS-6283-2026` |
| `scholar` | Google Scholar user ID | `xxxxxxxxxxxx` |
| `preset` | Card style: `aurora`, `minimal`, or `journal` | `aurora` |
| `theme` | Card theme: `dark` or `light` | `dark` |
| `accent` | 6-digit hex color without `#` | `38bdf8` |
| `lang` | Interface language: `en` or `es` | `es` |

**Example:**
```text
[https://diegol117.github.io/cite-badge-github/?github=diegol117&orcid=0009-0003-5912-0066&preset=aurora&theme=dark](https://diegol117.github.io/cite-badge-github/?github=diegol117&orcid=0009-0003-5912-0066&preset=aurora&theme=dark)
```

---

## 📁 Project Structure

```text
cite-badge-github/
├── index.html      # Main page, SEO metadata, Open Graph & JSON-LD
├── styles.css      # Modern dark UI, glassmorphism layout & responsive grid
├── app.js          # API fetchers, SVG/PNG exporter, i18n (EN/ES) & snippets
├── favicon.svg     # Vector favicon
├── robots.txt      # Search engine crawler rules
├── sitemap.xml     # Sitemap for GitHub Pages
└── README.md       # Project documentation
```

---

## 🛠️ Local Development & Deploy on GitHub Pages

### Run locally
No build step or dependencies required. Serve the folder with any static server:
```bash
# Using Python
python3 -m http.server 8080

# Or using Node.js
npx serve .
```

### Deploy on GitHub Pages
1. Push the files in this repository to `https://github.com/diegol117/cite-badge-github`.
2. Go to **Settings → Pages**.
3. Under **Build and deployment**, select **Deploy from a branch**, choose `main` and `/ (root)`, and click **Save**.
4. Your site will be live at `https://diegol117.github.io/cite-badge-github/`.

---

## 🔒 Privacy & API Notes

- **No tracking or backend:** All requests go directly from your browser to the public GitHub, ORCID, and OpenAlex APIs.
- **Static exports:** Downloaded `.svg` and `.png` files are static snapshots—re-generate and replace the file in your repository whenever you want to refresh your numbers.
- **GitHub rate limits:** Unauthenticated GitHub API requests are limited per IP; if temporarily rate-limited, you can fill in values via **Manual metric overrides**.

---

## 👤 Author

**Diego Linares**  
[![Website](https://img.shields.io/badge/Website-diegol117.github.io-0f172a?style=flat-square&logo=googlechrome&logoColor=white)](https://diegol117.github.io/)
[![GitHub](https://img.shields.io/badge/GitHub-diegol117-181717?style=flat-square&logo=github&logoColor=white)](https://github.com/diegol117)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Diego%20Linares-0a66c2?style=flat-square&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/diegolinares117/)
