(() => {
  "use strict";

  const tabButtons = Array.from(document.querySelectorAll("[data-tab]"));
  const panels = Array.from(document.querySelectorAll('[role="tabpanel"]'));
  const yearLabel = document.querySelector("#copyright-year");
  const downloadButton = document.querySelector("#download-button");
  const releaseStatus = document.querySelector("#release-status");
  const releaseStatusMark = document.querySelector("#release-status-mark");
  const releaseMeta = document.querySelector("#release-meta");
  const releaseVersion = document.querySelector("#release-version");
  const releaseDate = document.querySelector("#release-date");
  const releaseSize = document.querySelector("#release-size");

  if (yearLabel) yearLabel.textContent = String(new Date().getFullYear());

  const panelNames = new Set(panels.map((panel) => panel.id));

  function activateTab(name, options = {}) {
    const nextName = panelNames.has(name) ? name : "overview";

    tabButtons.forEach((button) => {
      const selected = button.dataset.tab === nextName;
      button.classList.toggle("is-active", selected);
      button.setAttribute("aria-selected", String(selected));
      button.tabIndex = selected ? 0 : -1;
      if (selected && options.focus) button.focus();
    });

    panels.forEach((panel) => {
      const selected = panel.id === nextName;
      panel.hidden = !selected;
      panel.classList.toggle("is-active", selected);
    });

    if (options.updateHash !== false && window.location.hash !== "#" + nextName) {
      window.history.replaceState(null, "", "#" + nextName);
    }

    if (options.scrollTab) {
      const activeButton = tabButtons.find((button) => button.dataset.tab === nextName);
      if (activeButton && window.innerWidth <= 820) {
        activeButton.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "nearest" });
      }
    }
  }

  tabButtons.forEach((button, index) => {
    button.addEventListener("click", () => {
      activateTab(button.dataset.tab, { scrollTab: true });
    });

    button.addEventListener("keydown", (event) => {
      let nextIndex = index;
      if (event.key === "ArrowRight") nextIndex = (index + 1) % tabButtons.length;
      else if (event.key === "ArrowLeft") nextIndex = (index - 1 + tabButtons.length) % tabButtons.length;
      else if (event.key === "Home") nextIndex = 0;
      else if (event.key === "End") nextIndex = tabButtons.length - 1;
      else return;

      event.preventDefault();
      activateTab(tabButtons[nextIndex].dataset.tab, { focus: true, scrollTab: true });
    });
  });

  document.querySelectorAll("[data-tab-link]").forEach((link) => {
    link.addEventListener("click", (event) => {
      const name = link.dataset.tabLink;
      if (!panelNames.has(name)) return;
      event.preventDefault();
      activateTab(name, { scrollTab: true });
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  });

  window.addEventListener("hashchange", () => {
    const name = window.location.hash.slice(1);
    if (panelNames.has(name)) activateTab(name, { updateHash: false });
  });

  const initialTab = window.location.hash.slice(1);
  activateTab(panelNames.has(initialTab) ? initialTab : "overview", { updateHash: false });

  function formatFileSize(bytes) {
    if (!Number.isFinite(bytes) || bytes <= 0) return "";
    if (bytes < 1024 * 1024) return Math.round(bytes / 1024) + " КБ";
    return (bytes / (1024 * 1024)).toFixed(1).replace(".", ",") + " МБ";
  }

  function setReleaseMessage(message, state = "pending") {
    if (releaseStatus) releaseStatus.textContent = message;
    if (releaseStatusMark) {
      releaseStatusMark.classList.toggle("is-ready", state === "ready");
      releaseStatusMark.classList.toggle("is-error", state === "error");
    }
  }

  function disableDownload(message) {
    if (!downloadButton) return;
    downloadButton.href = "#";
    downloadButton.setAttribute("aria-disabled", "true");
    downloadButton.tabIndex = -1;
    downloadButton.classList.add("is-disabled");
    downloadButton.textContent = message;
  }

  if (downloadButton) {
    downloadButton.addEventListener("click", (event) => {
      if (downloadButton.getAttribute("aria-disabled") === "true") event.preventDefault();
    });
  }

  async function loadLatestRelease() {
    if (!releaseStatus || !downloadButton) return;

    try {
      const response = await fetch(
        "https://api.github.com/repos/anireilst/anireil-app/releases/latest",
        { headers: { Accept: "application/vnd.github+json" } }
      );

      if (response.status === 404) {
        setReleaseMessage("Публичный релиз пока не опубликован.");
        disableDownload("Релиз готовится");
        return;
      }

      if (!response.ok) {
        throw new Error("GitHub Releases returned " + response.status);
      }

      const release = await response.json();
      const apk = Array.isArray(release.assets)
        ? release.assets.find((asset) => asset.name.toLowerCase() === "anireil.apk" && asset.size > 0)
        : null;

      if (!apk || !apk.browser_download_url) {
        setReleaseMessage("Релиз найден, но файл Anireil.apk ещё не прикреплён.");
        disableDownload("APK пока не загружен");
        return;
      }

      downloadButton.href = apk.browser_download_url;
      downloadButton.setAttribute("aria-disabled", "false");
      downloadButton.removeAttribute("tabindex");
      downloadButton.classList.remove("is-disabled");
      downloadButton.innerHTML = 'Скачать Anireil.apk <span aria-hidden="true">↓</span>';
      downloadButton.setAttribute("target", "_blank");
      downloadButton.setAttribute("rel", "noopener noreferrer");

      const tag = release.tag_name || release.name || "Последняя версия";
      if (releaseVersion) releaseVersion.textContent = tag;
      if (releaseDate && release.published_at) {
        const date = new Date(release.published_at);
        releaseDate.textContent = Number.isNaN(date.getTime())
          ? ""
          : "Опубликовано: " + new Intl.DateTimeFormat("ru-RU", { day: "numeric", month: "long", year: "numeric" }).format(date);
      }
      if (releaseSize) releaseSize.textContent = formatFileSize(apk.size);
      if (releaseMeta) releaseMeta.hidden = false;
      setReleaseMessage("Доступна последняя опубликованная стабильная версия.", "ready");
    } catch (error) {
      console.warn("Не удалось проверить релиз Anireil:", error);
      setReleaseMessage("Не удалось проверить релиз автоматически. Открой страницу всех выпусков.", "error");
      disableDownload("Проверка временно недоступна");
    }
  }

  loadLatestRelease();
})();