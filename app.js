document.addEventListener("DOMContentLoaded", () => {
  if (window.lucide) {
    window.lucide.createIcons();
  }

  const header = document.getElementById("site-header");
  const menu = document.getElementById("nav-menu");
  const button = document.getElementById("menu-button");

  const updateHeader = () => {
    header.classList.toggle("scrolled", window.scrollY > 24);
  };

  const setMenu = (isOpen) => {
    menu.classList.toggle("open", isOpen);
    document.body.classList.toggle("menu-open", isOpen);
    button.setAttribute("aria-expanded", String(isOpen));
    button.setAttribute("aria-label", isOpen ? "Fechar menu" : "Abrir menu");

    const icon = button.querySelector("i");
    if (icon) {
      icon.setAttribute("data-lucide", isOpen ? "x" : "menu");
      window.lucide?.createIcons();
    }
  };

  updateHeader();
  window.addEventListener("scroll", updateHeader, { passive: true });

  button.addEventListener("click", () => {
    setMenu(!menu.classList.contains("open"));
  });

  menu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setMenu(false));
  });

  document.addEventListener("click", (event) => {
    const clickedInsideMenu = menu.contains(event.target);
    const clickedButton = button.contains(event.target);

    if (window.innerWidth <= 980 && !clickedInsideMenu && !clickedButton) {
      setMenu(false);
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      setMenu(false);
    }
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 980) {
      setMenu(false);
    }
  });
});
