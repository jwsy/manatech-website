const menuButton = document.querySelector(".nav-toggle");
const navigation = document.querySelector("#site-navigation");

if (menuButton && navigation) {
  const menuLabel = menuButton.querySelector(".sr-only");
  const closeMenu = () => {
    menuButton.setAttribute("aria-expanded", "false");
    navigation.removeAttribute("data-open");
    if (menuLabel) menuLabel.textContent = "Open navigation";
  };

  menuButton.addEventListener("click", () => {
    const isOpen = menuButton.getAttribute("aria-expanded") === "true";
    menuButton.setAttribute("aria-expanded", String(!isOpen));
    if (menuLabel) menuLabel.textContent = isOpen ? "Open navigation" : "Close navigation";
    if (isOpen) {
      navigation.removeAttribute("data-open");
    } else {
      navigation.setAttribute("data-open", "true");
    }
  });

  navigation.addEventListener("click", (event) => {
    if (event.target instanceof HTMLAnchorElement) closeMenu();
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeMenu();
  });
}

const copyButton = document.querySelector("[data-copy-email]");
const copyStatus = document.querySelector(".copy-status");

if (copyButton && copyStatus) {
  copyButton.addEventListener("click", async () => {
    const email = copyButton.getAttribute("data-copy-email");
    if (!email) return;

    try {
      await navigator.clipboard.writeText(email);
      copyStatus.textContent = "Email copied to clipboard.";
    } catch {
      copyStatus.textContent = "Copy unavailable. Please use the email link above.";
    }
  });
}

const year = document.querySelector("#year");
if (year) year.textContent = String(new Date().getFullYear());
