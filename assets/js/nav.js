// Builds the sidebar navigation and mobile toggle on every page using NAV_SECTIONS.
(function () {
  function currentFile() {
    const parts = window.location.pathname.split("/");
    return parts[parts.length - 1] || "index.html";
  }

  function buildSidebar() {
    const sidebar = document.getElementById("sidebar");
    if (!sidebar || typeof NAV_SECTIONS === "undefined") return;

    const here = currentFile();
    let html = '<div class="brand"><a href="index.html">BA Reference Guide</a></div>';
    html += '<nav class="side-nav">';

    NAV_SECTIONS.forEach((section) => {
      html += `<div class="nav-section"><h3>${section.title}</h3><ul>`;
      section.items.forEach((item) => {
        const active = item.file === here ? ' class="active"' : "";
        html += `<li><a href="${item.file}"${active}>${item.title}</a></li>`;
      });
      html += "</ul></div>";
    });

    html += "</nav>";
    sidebar.innerHTML = html;
  }

  function buildToggle() {
    const toggle = document.getElementById("navToggle");
    const sidebar = document.getElementById("sidebar");
    if (!toggle || !sidebar) return;
    toggle.addEventListener("click", () => {
      sidebar.classList.toggle("open");
    });
    sidebar.querySelectorAll("a").forEach((a) =>
      a.addEventListener("click", () => sidebar.classList.remove("open"))
    );
  }

  document.addEventListener("DOMContentLoaded", () => {
    buildSidebar();
    buildToggle();
  });
})();
