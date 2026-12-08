const header = document.querySelector(".site-header");
const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".primary-nav");
const toTopButton = document.querySelector(".to-top");
const yearLabel = document.querySelector("#current-year");
const staffSearch = document.querySelector("#staff-search");
const staffTable = document.querySelector("#staff-table");
const staffCount = document.querySelector("#staff-count");
const watchVideoButton = document.querySelector("#watch-video");
const videoDialog = document.querySelector("#who-video-dialog");
const videoPanel = document.querySelector(".who-video-panel");
const videoFrame = document.querySelector("#who-video-frame");
const videoCloseButton = document.querySelector("#who-video-close");
const videoFullscreenButton = document.querySelector("#who-video-fullscreen");
const videoStatus = document.querySelector("#who-video-status");

document.documentElement.classList.add("js");

if (yearLabel) {
  yearLabel.textContent = new Date().getFullYear();
}

if (watchVideoButton && videoDialog && videoPanel && videoFrame && videoCloseButton && videoFullscreenButton && videoStatus) {
  const videoUrl = "https://www.youtube-nocookie.com/embed/bFOoqyuGEcM?autoplay=1&rel=0&playsinline=1";
  const isLocalFile = window.location.protocol === "file:" || window.location.origin === "null";

  watchVideoButton.addEventListener("click", () => {
    videoStatus.textContent = "";
    videoDialog.showModal();

    if (isLocalFile) {
      videoStatus.textContent = "Video YouTube tidak dapat diputar saat halaman dibuka langsung dari file. Jalankan situs melalui server HTTP/HTTPS, misalnya Live Server.";
    } else {
      videoFrame.src = `${videoUrl}&origin=${encodeURIComponent(window.location.origin)}`;
    }

    videoCloseButton.focus();
  });

  videoCloseButton.addEventListener("click", () => videoDialog.close());
  videoDialog.addEventListener("click", (event) => {
    if (event.target === videoDialog) videoDialog.close();
  });

  videoDialog.addEventListener("close", () => {
    videoFrame.removeAttribute("src");
    videoStatus.textContent = "";
    watchVideoButton.focus();

    if (document.fullscreenElement === videoPanel) {
      document.exitFullscreen().catch((error) => {
        console.error("Could not exit fullscreen after closing the video.", error);
      });
    }
  });

  videoFullscreenButton.addEventListener("click", () => {
    if (typeof videoPanel.requestFullscreen !== "function" || typeof document.exitFullscreen !== "function") {
      videoStatus.textContent = "Mode layar penuh tidak didukung di browser ini.";
      return;
    }

    const fullscreenChange = document.fullscreenElement === videoPanel
      ? document.exitFullscreen()
      : videoPanel.requestFullscreen();

    fullscreenChange
      .then(() => {
        videoStatus.textContent = "";
      })
      .catch((error) => {
        videoStatus.textContent = "Mode layar penuh tidak dapat dibuka.";
        console.error("Could not toggle video fullscreen.", error);
      });
  });

  document.addEventListener("fullscreenchange", () => {
    const isFullscreen = document.fullscreenElement === videoPanel;
    videoFullscreenButton.setAttribute(
      "aria-label",
      isFullscreen ? "Keluar dari layar penuh" : "Tampilkan video layar penuh",
    );
    videoFullscreenButton.title = isFullscreen ? "Keluar dari layar penuh" : "Layar penuh";
  });
}

if (staffSearch && staffTable && staffCount) {
  const staffRows = [...staffTable.querySelectorAll("tbody tr:not(.staff-group)")];
  const groupRows = [...staffTable.querySelectorAll("tbody tr.staff-group")];

  staffSearch.addEventListener("input", () => {
    const query = staffSearch.value.trim().toLocaleLowerCase("id");
    let visibleCount = 0;

    staffRows.forEach((row) => {
      const isMatch = row.textContent.toLocaleLowerCase("id").includes(query);
      row.hidden = !isMatch;
      if (isMatch) visibleCount += 1;
    });

    groupRows.forEach((group) => {
      let nextRow = group.nextElementSibling;
      let hasVisibleRow = false;

      while (nextRow && !nextRow.classList.contains("staff-group")) {
        if (!nextRow.hidden) hasVisibleRow = true;
        nextRow = nextRow.nextElementSibling;
      }

      group.hidden = !hasVisibleRow;
    });

    staffCount.textContent = query
      ? `${visibleCount} nama cocok dari ${staffRows.length} tenaga pendidik`
      : `${staffRows.length} nama tenaga pendidik`;
  });
}

function updateScrollState() {
  const isScrolled = window.scrollY > 24;
  header?.classList.toggle("is-scrolled", isScrolled);
  toTopButton?.classList.toggle("is-visible", window.scrollY > 500);
}

updateScrollState();
window.addEventListener("scroll", updateScrollState, { passive: true });

function setMenuOpen(isOpen) {
  if (!menuToggle || !navigation) return;
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Tutup menu navigasi" : "Buka menu navigasi");
  navigation.classList.toggle("is-open", isOpen);
  document.body.classList.toggle("menu-open", isOpen);
}

menuToggle?.addEventListener("click", () => {
  setMenuOpen(menuToggle.getAttribute("aria-expanded") !== "true");
});

navigation?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => setMenuOpen(false));
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    setMenuOpen(false);
    if (videoDialog?.open) videoDialog.close();
  }
});

toTopButton?.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll(".reveal").forEach((element) => revealObserver.observe(element));
} else {
  document.querySelectorAll(".reveal").forEach((element) => element.classList.add("is-visible"));
}
