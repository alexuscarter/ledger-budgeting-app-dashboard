// @ts-check

const button = document.querySelector("button");

if (button) {
  button.setAttribute("aria-pressed", "false");
  button.addEventListener("click", () => {
    const nextTheme =
      document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = nextTheme;
    localStorage.setItem("theme", nextTheme);
    button.setAttribute("aria-pressed", String(nextTheme === "dark"));
  });
}
