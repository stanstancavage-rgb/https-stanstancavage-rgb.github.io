/**
 * Modernized GitHub Repository Browser & Syntax Highlighter (ES6+ Vanilla JS)
 * Replaces legacy jQuery Repo.js + vanGogh plugins
 */

const CONFIG = {
  username: "stanstancavage-rgb",
  defaultBranch: "main",
  navSelector: "nav",
  containerSelector: "#spot3",
  hljsCdn: "https://cloudflare.com",
  hljsStyle: "https://cloudflare.com",
};

const EXT_MAP = {
  as: "actionscript",
  coffee: "coffeescript",
  css: "css",
  html: "html",
  js: "javascript",
  json: "json",
  md: "markdown",
  php: "php",
  py: "python",
  rb: "ruby",
  xml: "xml",
};

const MIME_MAP = {
  png: "image/png",
  gif: "image/gif",
  jpg: "image/jpeg",
  jpeg: "image/jpeg",
  ico: "image/x-icon",
  svg: "image/svg+xml",
  webp: "image/webp",
};

/* ==========================================================================
   MODULE 1: Utilities & Style Injection
   ========================================================================== */

const Utils = {
  decodeBase64UTF8(base64) {
    const clean = base64.replace(/\s/g, "");
    const binary = atob(clean);
    const bytes = Uint8Array.from(binary, (char) => char.charCodeAt(0));
    return new TextDecoder().decode(bytes);
  },

  escapeHTML(str) {
    const div = document.createElement("div");
    div.textContent = str;
    return div.innerHTML;
  },

  sanitizeId(str) {
    return str.toLowerCase().replace(/[^a-z0-9_-]/g, "_");
  },

  injectAssets() {
    if (!document.getElementById("hljs-theme")) {
      const link = document.createElement("link");
      link.id = "hljs-theme";
      link.rel = "stylesheet";
      link.href = CONFIG.hljsStyle;
      document.head.appendChild(link);
    }

    if (!document.getElementById("repo-viewer-css")) {
      const style = document.createElement("style");
      style.id = "repo-viewer-css";
      style.textContent = `
        .repo, .repo * { box-sizing: border-box; }
        .repo {
          width: 100%; margin: 0 0 15px 0; position: relative;
          color: #333; font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
          overflow: hidden; transition: height 0.25s ease;
        }
        .repo h2 { padding: 0 0 0 10px; font-size: 20px; line-height: 26px; font-weight: normal; margin: 10px 0 4px; }
        .repo h2 a { color: #4183c4; text-decoration: none; cursor: pointer; }
        .repo h2 a:nth-of-type(1), .repo h2 a.active { font-weight: bold; color: #000; }
        .repo h2 a:after { content: "/"; color: #999; padding: 0 5px; font-weight: normal; }
        .repo h2 a:last-child:after { content: ""; }
        .repo p.language, .repo p.description { padding: 0 10px; margin: 2px 0 8px; font-size: 13px; color: #666; }
        .repo .loader {
          display: flex; align-items: center; justify-content: center;
          height: 150px; font-size: 14px; color: #666;
        }
        .repo.loaded .loader { display: none; }
        .repo .page {
          background: #f8f8f8; border: 1px solid #ddd; border-radius: 4px;
          opacity: 0; left: 100%; width: 98%; position: absolute;
          transition: all 0.25s ease;
        }
        .repo .page.active { left: 1%; opacity: 1; position: relative; }
        .repo .page.left { left: -100%; }
        .repo ul { list-style: none; margin: 0; padding: 0; }
        .repo li {
          width: 100%; border-bottom: 1px solid #e1e4e8; position: relative;
          white-space: nowrap; font-size: 13px;
        }
        .repo li:last-child { border-bottom: 0; }
        .repo li.titles {
          background: linear-gradient(#fafafa, #eaeaea);
          font-weight: bold; padding: 10px 12px;
        }
        .repo li a {
          color: #4183c4; width: 100%; padding: 9px 12px;
          display: block; text-decoration: none;
        }
        .repo li a:hover { background: #f1f6fb; text-decoration: underline; }
        .repo li.dir a::before { content: "📁 "; }
        .repo li.file a::before { content: "📄 "; }
        .repo .image { padding: 16px; text-align: center; background: #fff; }
        .repo .image img { max-width: 100%; height: auto; border: 1px solid #eee; }
        /* Syntax Highlighter & Line Numbers */
        .vg-container {
          display: flex; overflow: auto; background: #fff;
          font-family: "SFMono-Regular", Consolas, "Liberation Mono", Menlo, monospace;
          font-size: 13px; line-height: 1.5;
        }
        .vg-gutter {
          background: #f6f8fa; border-right: 1px solid #ddd;
          text-align: right; color: #999; padding: 1em 0.6em;
          user-select: none; flex-shrink: 0;
        }
        .vg-number { display: block; cursor: pointer; text-decoration: none; color: inherit; }
        .vg-number:hover { color: #000; }
        .vg-code { margin: 0; padding: 1em 0.8em; flex-grow: 1; overflow-x: auto; }
        .vg-line { display: block; min-height: 1.5em; }
        .vg-line.vg-highlight { background-color: #fffbdd; }
      `;
      document.head.appendChild(style);
    }
  },
};

/* ==========================================================================
   MODULE 2: Syntax Highlighter (Modernized vanGogh)
   ========================================================================== */

const CodeHighlighter = {
  hljsPromise: null,

  loadHighlightJS() {
    if (window.hljs) return Promise.resolve(window.hljs);
    if (!this.hljsPromise) {
      this.hljsPromise = new Promise((resolve, reject) => {
        const script = document.createElement("script");
        script.src = CONFIG.hljsCdn;
        script.onload = () => resolve(window.hljs);
        script.onerror = reject;
        document.head.appendChild(script);
      });
    }
    return this.hljsPromise;
  },

  async render(preElement, rawCode, language) {
    let highlightedHTML = Utils.escapeHTML(rawCode);

    try {
      const hljs = await this.loadHighlightJS();
      if (hljs) {
        highlightedHTML =
          language && hljs.getLanguage(language) ?
          hljs.highlight(rawCode, {
            language
          }).value :
          hljs.highlightAuto(rawCode).value;
      }
    } catch (err) {
      console.warn("Highlight fallback triggered:", err);
    }

    const lines = highlightedHTML.split("\n");
    const uniqueId = `vg-${Math.random().toString(36).slice(2, 8)}`;

    const gutterHTML = lines
      .map((_, i) => `<a class="vg-number" data-line="${i + 1}">${i + 1}</a>`)
      .join("");

    const codeHTML = lines
      .map(
        (line, i) =>
        `<div class="vg-line" id="${uniqueId}-${i + 1}">${line || " "}</div>`
      )
      .join("");

    preElement.className = "vg-container";
    preElement.innerHTML = `
      <div class="vg-gutter">${gutterHTML}</div>
      <code class="vg-code">${codeHTML}</code>
    `;

    // Line click highlighting (supports Shift-click range)
    let lastClickedLine = null;
    preElement.querySelector(".vg-gutter").addEventListener("click", (e) => {
      const btn = e.target.closest(".vg-number");
      if (!btn) return;

      const lineNum = parseInt(btn.dataset.line, 10);
      const allLines = preElement.querySelectorAll(".vg-line");

      if (!e.ctrlKey && !e.metaKey) {
        allLines.forEach((el) => el.classList.remove("vg-highlight"));
      }

      if (e.shiftKey && lastClickedLine !== null) {
        const start = Math.min(lastClickedLine, lineNum);
        const end = Math.max(lastClickedLine, lineNum);
        for (let i = start; i <= end; i++) {
          preElement.querySelector(`#${uniqueId}-${i}`)?.classList.add("vg-highlight");
        }
      } else {
        preElement.querySelector(`#${uniqueId}-${lineNum}`)?.classList.toggle("vg-highlight");
        lastClickedLine = lineNum;
      }
    });
  },
};

/* ==========================================================================
   MODULE 3: GitHub Repository Viewer Class
   ========================================================================== */

class RepoViewer {
  constructor(targetElement, options) {
    this.target = targetElement;
    this.settings = {
      user: CONFIG.username,
      name: "",
      language: "",
      description: "",
      branch: CONFIG.defaultBranch,
      ...options,
    };

    this.namespace = Utils.sanitizeId(this.settings.name);
    this.fileCache = new Map();
    this.init();
  }

  async init() {
    this.target.innerHTML = `
      <div class="repo">
        <h2><a href="#" data-target="${this.namespace}_root" class="active">${Utils.escapeHTML(this.settings.name)}</a></h2>
        <p class="language">${Utils.escapeHTML(this.settings.language || "Repository")}</p>
        <p class="description">${Utils.escapeHTML(this.settings.description || "")}</p>
        <div class="loader">Loading repository files...</div>
        <div class="page active" id="${this.namespace}_root">
          <ul><li class="titles"><span>name</span></li></ul>
        </div>
      </div>
    `;

    this.container = this.target.querySelector(".repo");
    this.header = this.container.querySelector("h2");
    this.bindEvents();

    try {
      await this.loadTree();
    } catch (err) {
      this.container.querySelector(".loader").textContent = `Error loading repository: ${err.message}`;
    }
  }

  async loadTree() {
    const apiUrl = `https://github.com{this.settings.user}/${this.settings.name}/git/trees/${this.settings.branch}?recursive=1`;
    const res = await fetch(apiUrl);
    if (!res.ok) throw new Error(`GitHub API returned ${res.status}`);

    const data = await res.json();
    const folders = new Map();
    folders.set("", this.container.querySelector(`#${this.namespace}_root`));

    // Sort folders before files alphabetically
    const sortedTree = (data.tree || []).sort((a, b) => {
      if (a.type !== b.type) return a.type === "tree" ? -1 : 1;
      return a.path.localeCompare(b.path);
    });

    for (const item of sortedTree) {
      const parts = item.path.split("/");
      const itemName = parts.pop();
      const parentPath = parts.join("/");
      const parentPage = folders.get(parentPath);
      if (!parentPage) continue;
      const ul = parentPage.querySelector("ul");
      if (item.type === "tree") {
        const folderId = $ {
          this.namespace
        }
        _dir_$ {
          Utils.sanitizeId(item.path)
        };
        // Add directory link to parent page
        const li = document.createElement("li");
        li.className = "dir";
        li.innerHTML = < a href = "#"
        data - target = "${folderId}" > $ {
          Utils.escapeHTML(itemName)
        } < /a>;
        ul.appendChild(li);
        // Create sub-page for this directory
        const pageDiv = document.createElement("div");
        pageDiv.className = "page";
        pageDiv.id = folderId;
        pageDiv.dataset.parent = parentPage.id;
        pageDiv.innerHTML = `
• name
• ← Back
; this.container.appendChild(pageDiv); folders.set(item.path, pageDiv); } else if (item.type === "blob") { const fileId = ${this.namespace}file${Utils.sanitizeId(item.path)}`;
        // Add file link to parent page
        const li = document.createElement("li");
        li.className = "file";
        li.innerHTML = < a href = "#"
        data - target = "${fileId}"
        data - path = "${Utils.escapeHTML(item.path)}" > $ {
          Utils.escapeHTML(itemName)
        } < /a>;
        ul.appendChild(li);
      }
    }
    this.container.classList.add("loaded");
    this.updateHeight(this.container.querySelector(".page.active"));
  }
  bindEvents() {
    this.container.addEventListener("click", async (e) => {
      const link = e.target.closest("a");
      if (!link || !this.container.contains(link)) return;
      e.preventDefault();
      const li = link.closest("li");
      const currentPage = link.closest(".page");
      // 1. Clicked a File
      if (li && li.classList.contains("file")) {
        const fileId = link.dataset.target;
        const filePath = link.dataset.path;
        this.updateBreadcrumbs(link.textContent, fileId);
        let filePage = this.container.querySelector(#$ {
          fileId
        });
        if (!filePage) {
          filePage = await this.fetchAndRenderFile(fileId, filePath, currentPage.id);
        }
        if (filePage) this.transitionTo(filePage, "left");
        return;
      }
      // 2. Clicked a Folder
      if (li && li.classList.contains("dir")) {
        const targetId = link.dataset.target;
        const targetPage = this.container.querySelector(#$ {
          targetId
        });
        this.updateBreadcrumbs(link.textContent, targetId);
        if (targetPage) this.transitionTo(targetPage, "left");
        return;
      }
      // 3. Clicked "Back"
      if (li && li.classList.contains("back")) {
        const parentId = currentPage.dataset.parent;
        const parentPage = this.container.querySelector(#$ {
          parentId
        });
        if (this.header.children.length > 1) {
          this.header.lastElementChild.remove();
          this.header.lastElementChild.classList.add("active");
        }
        if (parentPage) this.transitionTo(parentPage, "right");
        return;
      }
      // 4. Clicked a Breadcrumb in 
      if (link.closest("h2")) {
        const targetId = link.dataset.target;
        const targetPage = this.container.querySelector(#$ {
          targetId
        });
        const crumbs = Array.from(this.header.querySelectorAll("a"));
        const clickedIndex = crumbs.indexOf(link);
        crumbs.slice(clickedIndex + 1).forEach((el) => el.remove());
        link.classList.add("active");
        if (targetPage) this.transitionTo(targetPage, "right");
      }
    });
  }
  async fetchAndRenderFile(fileId, filePath, parentId) {
    if (this.fileCache.has(filePath)) return this.fileCache.get(filePath);
    const url = https: //github.com{this.settings.user}/${this.settings.name}/contents/${filePath}?ref=${this.settings.branch};
      const res = await fetch(url);
    if (!res.ok) return null;
    const data = await res.json();
    const ext = data.name.split(".").pop().toLowerCase();
    const mime = MIME_MAP[ext] || "text/plain";
    const pageDiv = document.createElement("div");
    pageDiv.className = "file page";
    pageDiv.id = fileId;
    pageDiv.dataset.parent = parentId;
    if (mime.startsWith("image/")) {
      const cleanBase64 = data.content.replace(/\s/g, "");
      pageDiv.innerHTML = < div class = "image" > < img src = "data:${mime};base64,${cleanBase64}"
      alt = "${Utils.escapeHTML(data.name)}" / > < /div>;
    } else {
      const pre = document.createElement("pre");
      pageDiv.appendChild(pre);
      const decodedText = Utils.decodeBase64UTF8(data.content);
      await CodeHighlighter.render(pre, decodedText, EXT_MAP[ext]);
    }
    this.container.appendChild(pageDiv);
    this.fileCache.set(filePath, pageDiv);
    return pageDiv;
  }
  updateBreadcrumbs(label, targetId) {
    this.header.querySelectorAll("a").forEach((a) => a.classList.remove("active"));
    const crumb = document.createElement("a");
    crumb.href = "#";
    crumb.dataset.target = targetId;
    crumb.className = "active";
    crumb.textContent = label;
    this.header.appendChild(crumb);
  }
  transitionTo(nextPage, direction) {
    const activePage = this.container.querySelector(".page.active");
    if (activePage && activePage !== nextPage) {
      activePage.classList.remove("active");
      if (direction === "left") activePage.classList.add("left");
    }
    nextPage.classList.remove("left");
    nextPage.classList.add("active");
    this.updateHeight(nextPage);
  }
  updateHeight(activePage) {
    if (!activePage) return;
    requestAnimationFrame(() => {
      const headerHeight = this.header.offsetHeight || 0;
      const langHeight = this.container.querySelector(".language")?.offsetHeight || 0;
      const descHeight = this.container.querySelector(".description")?.offsetHeight || 0;
      const pageHeight = activePage.offsetHeight || 200;
      this.container.style.height = $ {
        headerHeight + langHeight + descHeight + pageHeight + 35
      }
      px;
    });
  }
}
/* ==========================================================================
MODULE 4: App Initialization (Replaces getRepos)
========================================================================== */
async function initRepoPortfolio() {
    Utils.injectAssets();
    const nav = document.querySelector(CONFIG.navSelector);
    const container = document.querySelector(CONFIG.containerSelector);
    if (!nav || !container) return;
    try {
      const res = await fetch(https: //github.com{CONFIG.username}/repos?sort=updated);
        if (!res.ok) throw new Error(HTTP $ {
          res.status
        });
        const repos = await res.json();
        if (!repos.length) {
          container.textContent = "No repositories found.";
          return;
        }
        const renderRepo = (repo) => {
          new RepoViewer(container, {
            user: CONFIG.username,
            name: repo.name,
            language: repo.language,
            description: repo.description,
            branch: repo.default_branch || CONFIG.defaultBranch,
          });
        };
        const fragment = document.createDocumentFragment(); repos.forEach((repo, idx) => {
          const btn = document.createElement("button");
          btn.className = "notranslate";
          btn.textContent = repo.name;
          btn.addEventListener("click", () => renderRepo(repo));
          fragment.appendChild(btn);
          if (idx < repos.length - 1) {
            fragment.appendChild(document.createTextNode(" "));
          }
        }); nav.innerHTML = ""; nav.appendChild(fragment);
        // Load the first repository automatically
        renderRepo(repos[0]);
      }
      catch (err) {
        console.error("Failed to fetch repositories:", err);
        container.textContent = "Unable to load GitHub repositories.";
      }
    }
    document.addEventListener("DOMContentLoaded", initRepoPortfolio);
