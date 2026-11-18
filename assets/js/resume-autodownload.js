// Mobile-only: once per browser session, ask visitors "Download Resume?" when the
// site is opened (e.g. from a QR code at a career fair). If they accept, the PDF
// resume downloads to their device. The download runs from the button tap, so
// mobile browsers treat it as a user action and don't block it.
(() => {
  const RESUME_URL = "/assets/css/static/files/Kaylee_Scanlin_Resume.pdf";
  const RESUME_NAME = "Kaylee_Scanlin_Resume.pdf";
  const SESSION_KEY = "resume-download-prompted";

  function isMobile() {
    if (navigator.userAgentData && typeof navigator.userAgentData.mobile === "boolean") {
      if (navigator.userAgentData.mobile) return true;
    }
    const ua = navigator.userAgent || "";
    if (/Android|iPhone|iPad|iPod|Mobile|Silk|Kindle|BlackBerry|Opera Mini|IEMobile/i.test(ua)) return true;
    // iPadOS 13+ reports itself as desktop Safari ("MacIntel") but has touch.
    return navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1;
  }

  if (!isMobile()) return;

  try {
    if (sessionStorage.getItem(SESSION_KEY)) return;
    sessionStorage.setItem(SESSION_KEY, "1");
  } catch (_) {
    // Storage blocked (private mode etc.) — still prompt, just without the once-per-session guard.
  }

  function download() {
    const a = document.createElement("a");
    a.href = RESUME_URL;
    a.download = RESUME_NAME;
    a.rel = "noopener";
    a.style.display = "none";
    document.body.appendChild(a);
    a.click();
    a.remove();
  }

  function showPrompt() {
    const overlay = document.createElement("div");
    overlay.setAttribute("role", "presentation");
    overlay.style.cssText = [
      "position:fixed", "inset:0", "z-index:9999",
      "display:flex", "align-items:center", "justify-content:center",
      "padding:1rem", "background:rgba(0,0,0,.55)",
    ].join(";");

    const box = document.createElement("div");
    box.setAttribute("role", "dialog");
    box.setAttribute("aria-modal", "true");
    box.setAttribute("aria-labelledby", "resume-dl-title");
    box.style.cssText = [
      "width:min(22rem,100%)", "padding:1.5rem",
      "background:var(--bg,#212122)", "color:var(--text,#F0EAD6)",
      "border:1px solid var(--border-strong,rgba(245,245,245,.35))",
      "font-family:inherit", "text-align:center",
    ].join(";");

    const title = document.createElement("h2");
    title.id = "resume-dl-title";
    title.textContent = "Download Resume?";
    title.style.cssText = "margin:0 0 1.25rem;font-size:1.25rem;";

    const row = document.createElement("div");
    row.style.cssText = "display:flex;gap:.75rem;justify-content:center;flex-wrap:wrap;";

    const makeBtn = (label) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "btn";
      b.textContent = label;
      b.style.cssText = "font:inherit;color:inherit;background:transparent;cursor:pointer;min-width:6.5rem;";
      return b;
    };
    const yes = makeBtn("Download");
    const no = makeBtn("No thanks");

    const close = () => {
      document.removeEventListener("keydown", onKey);
      overlay.remove();
    };
    const onKey = (e) => { if (e.key === "Escape") close(); };

    yes.addEventListener("click", () => { download(); close(); });
    no.addEventListener("click", close);
    overlay.addEventListener("click", (e) => { if (e.target === overlay) close(); });
    document.addEventListener("keydown", onKey);

    row.append(yes, no);
    box.append(title, row);
    overlay.append(box);
    document.body.append(overlay);
    yes.focus();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", showPrompt, { once: true });
  } else {
    showPrompt();
  }
})();
