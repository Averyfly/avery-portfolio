const translation = [...document.querySelectorAll("[data-en]")].map(node => [node, node.textContent]);
const links = [...document.querySelectorAll("a")];
const switcher = document.querySelector(".lang");
const heading = document.querySelector("h1");
let english = new URLSearchParams(location.search).get("lang") === "en";

function renderLanguage() {
  document.documentElement.lang = english ? "en" : "zh-CN";
  for (const [node, chinese] of translation) {
    node.textContent = english ? node.dataset.en : chinese;
  }
  document.title = heading.textContent + " · Avery Li";
  switcher.textContent = english ? "中文" : "EN";
  switcher.lang = english ? "zh-CN" : "en";
  switcher.setAttribute("aria-label", english ? "切换到中文" : "Switch to English");
  document.querySelector("nav").setAttribute("aria-label", english ? "Next project" : "下一个项目");
  links.forEach(link => {
    const url = new URL(link.href);
    if (english) url.searchParams.set("lang", "en");
    else url.searchParams.delete("lang");
    link.href = url.href;
  });
}

switcher.addEventListener("click", () => {
  english = !english;
  const url = new URL(location.href);
  if (english) url.searchParams.set("lang", "en");
  else url.searchParams.delete("lang");
  history.replaceState(null, "", url);
  renderLanguage();
});
renderLanguage();
