// Mobile-only: automatically download the PDF resume once per browser session
// when the site is opened (e.g. from a QR code at a career fair).
(() => {
  const RESUME_URL = "/assets/css/static/files/Kaylee_Scanlin_Resume.pdf";
  const RESUME_NAME = "Kaylee_Scanlin_Resume.pdf";
  const SESSION_KEY = "resume-autodownloaded";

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
    // Storage blocked (private mode etc.) — still download, just without the once-per-session guard.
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

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", download, { once: true });
  } else {
    download();
  }
})();
