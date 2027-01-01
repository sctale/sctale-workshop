/* SCTale 工坊 — 页面渲染与交互 */
(function () {
  "use strict";

  var DATA = window.SCTALE_WORKSHOP;
  if (!DATA || !Array.isArray(DATA.projects)) return;

  // 两个国内加速节点是固定配置：即使 site-data.js 被并发任务改成一条，也自动补齐。
  // 如需更换节点，改这里与 site-data.js 的 mirrors，并同步发布技能里的规则。
  var REQUIRED_MIRRORS = [
    { label: "国内加速 A", host: "gh-proxy.com", prefix: "https://gh-proxy.com/", recommended: true },
    { label: "国内加速 B", host: "ghproxy.net", prefix: "https://ghproxy.net/", recommended: false },
  ];

  function effectiveMirrors() {
    var list = (Array.isArray(DATA.mirrors) ? DATA.mirrors : []).slice();
    REQUIRED_MIRRORS.forEach(function (required) {
      var exists = list.some(function (m) {
        return m && m.host === required.host;
      });
      if (!exists) list.push(required);
    });
    return list;
  }

  var projects = DATA.projects.slice();

  function esc(value) {
    return String(value == null ? "" : value).replace(/[&<>"']/g, function (ch) {
      return {
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;",
      }[ch];
    });
  }

  function formatDate(iso) {
    var parts = String(iso || "").split("-");
    return parts.length === 3 ? parts[0] + "." + parts[1] + "." + parts[2] : iso;
  }

  function byNewest(a, b) {
    var ak = a.release.at || a.release.date;
    var bk = b.release.at || b.release.date;
    return String(bk).localeCompare(String(ak));
  }

  function stageMarkup(project, variant) {
    var cover = project.cover
      ? '<img src="' + esc(project.cover) + '" alt="' + esc(project.name) + ' 画面" loading="lazy" />'
      : '<img class="stage-fallback-icon" src="' + esc(project.icon) + '" alt="" loading="lazy" />';
    var iconOverlay = project.cover
      ? '<img class="stage-icon" src="' + esc(project.icon) + '" alt="" loading="lazy" />'
      : "";
    return (
      '<div class="' + (variant === "latest" ? "latest-stage" : "stage") +
      '" style="--tint: ' + esc(project.tint) + '">' +
      cover +
      iconOverlay +
      "</div>"
    );
  }

  /* ---------- Hero：最新更新 ---------- */

  var latestHost = document.getElementById("hero-latest");
  var latestDate = document.getElementById("hero-latest-date");
  var newest = projects.slice().sort(byNewest)[0];

  if (newest && latestHost) {
    latestHost.innerHTML =
      '<div class="latest-card">' +
      '<button class="latest-main" type="button" data-open="' + esc(newest.id) + '" aria-label="查看最新更新的 ' + esc(newest.name) + '">' +
      stageMarkup(newest, "latest") +
      '<div class="latest-meta"><span class="latest-badge">最新更新</span><span class="latest-version">v' + esc(newest.release.version) + "</span></div>" +
      '<div class="latest-name"><strong>' + esc(newest.name) + "</strong><span>" + esc(newest.latin) + "</span></div>" +
      "</button>" +
      '<div class="latest-action"><span class="latest-date">' + esc(formatDate(newest.release.date)) + "</span>" +
      '<button class="latest-link" type="button" data-download="' + esc(newest.id) + '" aria-label="选择通道下载最新更新的 ' + esc(newest.name) + ' 安装包">下载 APK<span aria-hidden="true">↓</span></button></div>' +
      "</div>";
  }

  if (latestDate && newest) latestDate.textContent = formatDate(newest.release.date);

  /* ---------- 作品卡片 ---------- */

  function factsMarkup(project) {
    return (
      '<div class="card-facts" aria-label="安装包信息">' +
      "<span>" + esc(project.release.platform) + "</span>" +
      "<span>" + esc(project.release.size) + "</span>" +
      "<span>" + esc(formatDate(project.release.date)) + " 更新</span>" +
      "</div>"
    );
  }

  function actionsMarkup(project) {
    return (
      '<div class="card-actions">' +
      '<button class="btn btn-primary btn--sm" type="button" data-download="' + esc(project.id) + '" aria-label="选择通道下载 ' + esc(project.name) + ' ' + esc(project.latin) + ' 安装包">下载 APK</button>' +
      '<button class="btn btn-ghost btn--sm" type="button" data-open="' + esc(project.id) + '" aria-label="查看 ' + esc(project.name) + ' 的详情与更新日志">详情与更新日志</button>' +
      "</div>"
    );
  }

  function gameCard(project) {
    return (
      '<article class="card card-game reveal" id="' + esc(project.id) + '">' +
      '<button class="card-cover" type="button" data-open="' + esc(project.id) + '" aria-label="查看 ' + esc(project.name) + ' 的详情">' +
      stageMarkup(project) +
      "</button>" +
      '<div class="card-body">' +
      '<div class="card-meta-top"><span>游戏 / GAME</span><span class="version">v' + esc(project.release.version) + "</span></div>" +
      '<h3 class="card-title">' + esc(project.name) + "</h3>" +
      '<p class="card-latin">' + esc(project.latin) + "</p>" +
      '<p class="card-desc">' + esc(project.tagline) + "</p>" +
      factsMarkup(project) +
      actionsMarkup(project) +
      "</div></article>"
    );
  }

  function toolCard(project, featured) {
    return (
      '<article class="card card-tool' + (featured ? " card-tool--wide" : "") + ' reveal" id="' + esc(project.id) + '">' +
      '<div class="card-body">' +
      '<img class="tool-icon" src="' + esc(project.icon) + '" alt="' + esc(project.name) + ' 图标" loading="lazy" style="--tint: ' + esc(project.tint) + '" />' +
      '<div class="tool-info">' +
      '<div class="card-meta-top"><span>工具 / TOOL</span><span class="version">v' + esc(project.release.version) + "</span></div>" +
      '<h3 class="card-title">' + esc(project.name) + "</h3>" +
      '<p class="card-latin">' + esc(project.latin) + "</p>" +
      '<p class="card-desc">' + esc(project.tagline) + "</p>" +
      factsMarkup(project) +
      actionsMarkup(project) +
      "</div></div></article>"
    );
  }

  var gameHost = document.getElementById("game-list");
  var toolHost = document.getElementById("tool-list");

  // 规则：板块内按发布日期倒序，新版本自动排到第一位；工具区第一张自动用宽卡。
  function sortedByRelease(list) {
    return list.slice().sort(byNewest);
  }

  if (gameHost) {
    gameHost.innerHTML = sortedByRelease(
      projects.filter(function (p) { return p.category === "game"; })
    ).map(gameCard).join("");
  }
  if (toolHost) {
    toolHost.innerHTML = sortedByRelease(
      projects.filter(function (p) { return p.category === "tool"; })
    ).map(function (p, index) { return toolCard(p, index === 0); }).join("");
  }

  var statGames = document.getElementById("stat-games");
  var statTools = document.getElementById("stat-tools");
  function countCategory(category) {
    return projects.filter(function (p) { return p.category === category; }).length;
  }
  if (statGames) statGames.textContent = String(countCategory("game"));
  if (statTools) statTools.textContent = String(countCategory("tool"));

  /* ---------- 详情对话框 ---------- */

  var dialog = document.getElementById("detail");
  var detailIcon = document.getElementById("detail-icon");
  var detailKicker = document.getElementById("detail-kicker");
  var detailTitle = document.getElementById("detail-title");
  var detailBody = document.getElementById("detail-body");
  var lastTrigger = null;

  function findProject(id) {
    for (var i = 0; i < projects.length; i += 1) {
      if (projects[i].id === id) return projects[i];
    }
    return null;
  }

  function openDetail(id, trigger) {
    var project = findProject(id);
    if (!project || !dialog) return;
    lastTrigger = trigger || null;

    detailIcon.src = project.icon;
    detailIcon.alt = project.name + " 图标";
    detailIcon.style.setProperty("--tint", project.tint);
    detailKicker.textContent =
      (project.category === "game" ? "游戏 / GAME" : "工具 / TOOL") + " · v" + project.release.version;
    detailTitle.textContent = project.name + " " + project.latin;

    var shots = (project.shots || []).filter(Boolean);
    var shotsMarkup = shots.length
      ? '<div class="detail-shots" aria-label="' + esc(project.name) + ' 截图">' +
        shots.map(function (src) {
          return '<img src="' + esc(src) + '" alt="' + esc(project.name) + ' 界面截图" />';
        }).join("") + "</div>"
      : "";

    var highlights = (project.highlights || []).map(function (item) {
      return "<li>" + esc(item) + "</li>";
    }).join("");

    var notes = (project.release.notes || []).map(function (item) {
      return "<li>" + esc(item) + "</li>";
    }).join("");

    detailBody.innerHTML =
      shotsMarkup +
      '<p class="detail-desc">' + esc(project.description) + "</p>" +
      '<div class="detail-facts">' +
      "<span>版本 v" + esc(project.release.version) + "</span>" +
      "<span>" + esc(project.release.platform) + "</span>" +
      "<span>" + esc(project.release.size) + "</span>" +
      "<span>" + esc(formatDate(project.release.date)) + " 发布</span>" +
      "</div>" +
      '<h3 class="detail-subhead">功能与特点</h3><ul class="detail-highlights">' + highlights + "</ul>" +
      '<h3 class="detail-subhead">v' + esc(project.release.version) + " 更新</h3><ul class=\"detail-notes\">" + notes + "</ul>" +
      '<div class="detail-actions">' +
      '<button class="btn btn-primary btn--sm" type="button" data-download="' + esc(project.id) + '" aria-label="选择通道下载 ' + esc(project.name) + ' ' + esc(project.latin) + ' 安装包">下载 APK</button>' +
      '<a class="btn btn-ghost btn--sm" href="' + esc(project.release.download) + '" download="download" rel="noopener" aria-label="从 GitHub 原链下载 ' + esc(project.name) + ' 安装包">GitHub 原链</a>' +
      '<a class="btn btn-ghost btn--sm" href="' + esc(project.release.page) + '" target="_blank" rel="noopener" aria-label="打开 ' + esc(project.name) + ' 的 Releases 页面">Releases 页 ↗</a>' +
      '<a class="link-quiet" href="' + esc(project.repo) + '" target="_blank" rel="noopener" aria-label="打开 ' + esc(project.name) + ' 源码仓库">源码仓库</a>' +
      "</div>";

    if (typeof dialog.showModal === "function") {
      dialog.showModal();
    } else {
      dialog.setAttribute("open", "");
    }
    if (typeof dialog.focus === "function") dialog.focus();
  }

  if (dialog) {
    document.addEventListener("click", function (event) {
      var trigger = event.target.closest("[data-open]");
      if (trigger) {
        event.preventDefault();
        openDetail(trigger.getAttribute("data-open"), trigger);
      }
    });

    dialog.addEventListener("click", function (event) {
      if (event.target === dialog) dialog.close();
    });

    dialog.addEventListener("close", function () {
      if (lastTrigger && typeof lastTrigger.focus === "function") lastTrigger.focus();
      lastTrigger = null;
    });
  }

  /* ---------- 下载通道选择 ---------- */

  var downloadDialog = document.getElementById("download");
  var downloadTitle = document.getElementById("download-title");
  var downloadMeta = document.getElementById("download-meta");
  var downloadList = document.getElementById("download-list");
  var downloadNote = document.getElementById("download-note");

  function openDownload(id, trigger) {
    var project = findProject(id);
    if (!project || !downloadDialog) return;

    downloadTitle.textContent = "下载 " + project.name;
    downloadMeta.textContent =
      "v" + project.release.version + " · " + project.release.platform + " · " + project.release.size;

    var mirrors = effectiveMirrors();
    var rows = mirrors.map(function (m) {
      return (
        '<li><a class="download-option' + (m.recommended ? " download-option--primary" : "") + '"' +
        ' href="' + esc(m.prefix + project.release.download) + '" download="download" rel="noopener"' +
        ' aria-label="通过 ' + esc(m.label) + ' 下载 ' + esc(project.name) + ' 安装包">' +
        '<span class="dl-main"><span class="dl-label">' + esc(m.label) +
        (m.recommended ? '<em class="dl-badge">推荐</em>' : "") + "</span>" +
        '<span class="dl-host">' + esc(m.host) + " · 国内加速</span></span>" +
        '<span class="dl-arrow" aria-hidden="true">↓</span></a></li>'
      );
    }).join("");

    rows +=
      '<li><a class="download-option download-option--ghost" href="' + esc(project.release.download) + '"' +
      ' download="download" rel="noopener" aria-label="从 GitHub 原链下载 ' + esc(project.name) + ' 安装包">' +
      '<span class="dl-main"><span class="dl-label">GitHub 原链</span>' +
      '<span class="dl-host">github.com · 需要网络可达</span></span>' +
      '<span class="dl-arrow" aria-hidden="true">↓</span></a></li>';

    downloadList.innerHTML = rows;
    downloadNote.textContent =
      "加速节点为第三方公益服务，可能限速或临时失效；打不开就换一条通道，或改用 GitHub 原链。节点实测日期：" +
      formatDate(DATA.mirrorCheckedAt) + "。";

    if (typeof downloadDialog.showModal === "function") {
      downloadDialog.showModal();
    } else {
      downloadDialog.setAttribute("open", "");
    }
    if (typeof downloadDialog.focus === "function") downloadDialog.focus();
  }

  if (downloadDialog) {
    document.addEventListener("click", function (event) {
      var trigger = event.target.closest("[data-download]");
      if (trigger) {
        event.preventDefault();
        openDownload(trigger.getAttribute("data-download"), trigger);
      }
    });

    downloadList.addEventListener("click", function (event) {
      if (event.target.closest("a")) {
        window.setTimeout(function () { downloadDialog.close(); }, 40);
      }
    });

    downloadDialog.addEventListener("click", function (event) {
      if (event.target === downloadDialog) downloadDialog.close();
    });
  }

  /* ---------- 支持 ?open=<id> 直接打开详情（便于分享某件作品） ---------- */

  var openParam = null;
  try {
    openParam = new URLSearchParams(window.location.search).get("open");
  } catch (error) {
    openParam = null;
  }
  if (openParam) {
    window.setTimeout(function () { openDetail(openParam, null); }, 60);
  }

  /* ---------- 页脚年份 / 页头阴影 / 进入动效 ---------- */

  var year = document.getElementById("footer-year");
  if (year) year.textContent = String(new Date().getFullYear());

  var header = document.querySelector(".site-header");
  function onScroll() {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 8);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  var revealItems = document.querySelectorAll(".reveal");
  var reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if ("IntersectionObserver" in window && !reduced) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-in");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: "0px 0px -40px 0px" });

    revealItems.forEach(function (item, index) {
      item.style.transitionDelay = Math.min(index * 60, 240) + "ms";
      observer.observe(item);
    });
  } else {
    revealItems.forEach(function (item) { item.classList.add("is-in"); });
  }
})();
