(() => {
  let dialog = null;
  let titleElement = null;
  let synopsisElement = null;
  let metaElement = null;
  let detailLink = null;
  let triggerElement = null;

  function safeHttpsUrl(value) {
    try {
      const url = new URL(String(value || ""));
      return url.protocol === "https:" ? url.href : "";
    } catch {
      return "";
    }
  }

  function ensureDialog() {
    if (dialog?.isConnected) {
      return;
    }

    dialog = document.createElement("dialog");
    dialog.className = "dialog synopsis-dialog";
    dialog.setAttribute("aria-labelledby", "synopsis-dialog-title");
    dialog.setAttribute("aria-describedby", "synopsis-dialog-copy");
    dialog.setAttribute("closedby", "any");
    dialog.innerHTML = `
      <div class="dialog__panel">
        <div class="dialog__header">
          <h2 id="synopsis-dialog-title" tabindex="-1"></h2>
          <button
            class="icon-button"
            type="button"
            data-synopsis-close
            aria-label="关闭简介"
            title="关闭"
          >
            <svg class="icon" viewBox="0 0 24 24" aria-hidden="true">
              <use href="#icon-close"></use>
            </svg>
          </button>
        </div>
        <div class="dialog__body synopsis-dialog__body">
          <div
            class="synopsis-dialog__meta"
            data-synopsis-meta
            aria-label="短剧信息"
            hidden
          ></div>
          <p
            class="synopsis-dialog__copy"
            id="synopsis-dialog-copy"
            data-synopsis-copy
          ></p>
          <div class="synopsis-dialog__actions" data-synopsis-actions hidden>
            <a
              class="synopsis-dialog__detail"
              data-synopsis-detail
              target="_blank"
              rel="noopener noreferrer"
              hidden
            >
              <span>查看官网详情</span>
              <svg class="icon" viewBox="0 0 24 24" aria-hidden="true">
                <use href="#icon-external"></use>
              </svg>
            </a>
          </div>
        </div>
      </div>
    `;

    titleElement = dialog.querySelector("#synopsis-dialog-title");
    synopsisElement = dialog.querySelector("[data-synopsis-copy]");
    metaElement = dialog.querySelector("[data-synopsis-meta]");
    detailLink = dialog.querySelector("[data-synopsis-detail]");
    const actionsElement = dialog.querySelector("[data-synopsis-actions]");
    dialog.actionsElement = actionsElement;
    document.body.append(dialog);

    dialog
      .querySelector("[data-synopsis-close]")
      .addEventListener("click", () => close());
    dialog.addEventListener("cancel", (event) => {
      event.preventDefault();
      close();
    });
    dialog.addEventListener("click", (event) => {
      if (event.target === dialog) {
        close();
      }
    });
    dialog.addEventListener("close", () => {
      dialog.classList.remove("is-closing");
      if (triggerElement?.isConnected) {
        triggerElement.focus({ preventScroll: true });
      }
      triggerElement = null;
    });
  }

  function renderMeta(meta) {
    const values = (Array.isArray(meta) ? meta : [])
      .map((value) => String(value || "").trim())
      .filter(Boolean);
    const uniqueValues = [...new Set(values)];
    metaElement.replaceChildren(
      ...uniqueValues.map((value) => {
        const item = document.createElement("span");
        item.textContent = value;
        return item;
      }),
    );
    metaElement.hidden = uniqueValues.length === 0;
  }

  function open({ title, synopsis, detailUrl = "", meta = [] } = {}) {
    const cleanSynopsis = String(synopsis || "").trim();
    if (!cleanSynopsis) {
      return;
    }

    ensureDialog();
    clearTimeout(dialog.closeMotionTimer);
    dialog.classList.remove("is-closing");
    triggerElement =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;

    const cleanTitle = String(title || "未命名短剧").trim() || "未命名短剧";
    titleElement.textContent = cleanTitle;
    synopsisElement.textContent = cleanSynopsis;
    renderMeta(meta);

    const cleanDetailUrl = safeHttpsUrl(detailUrl);
    detailLink.hidden = !cleanDetailUrl;
    dialog.actionsElement.hidden = !cleanDetailUrl;
    if (cleanDetailUrl) {
      detailLink.href = cleanDetailUrl;
      detailLink.setAttribute(
        "aria-label",
        `在红果官网查看《${cleanTitle}》详情`,
      );
    } else {
      detailLink.removeAttribute("href");
      detailLink.removeAttribute("aria-label");
    }

    if (!dialog.open) {
      dialog.showModal();
    }
    requestAnimationFrame(() => {
      titleElement.focus({ preventScroll: true });
      dialog.querySelector(".dialog__body")?.scrollTo({ top: 0 });
    });
  }

  function close() {
    if (!dialog?.open || dialog.classList.contains("is-closing")) {
      return;
    }

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (reduceMotion) {
      dialog.close();
      return;
    }

    dialog.classList.add("is-closing");
    dialog.closeMotionTimer = window.setTimeout(() => {
      dialog.close();
      dialog.classList.remove("is-closing");
    }, 160);
  }

  window.SynopsisDialog = { open, close };
})();
