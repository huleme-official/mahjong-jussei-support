(() => {
  const languages = {
    en: { html: "en", key: "en" },
    zh: { html: "zh-Hans", key: "zh" },
    ja: { html: "ja", key: "ja" }
  };

  const params = new URLSearchParams(window.location.search);
  const requested = params.get("lang");
  const initial = Object.hasOwn(languages, requested) ? requested : "en";

  function applyLanguage(language, updateAddress = false) {
    const selected = languages[language] || languages.en;
    document.documentElement.lang = selected.html;

    document.querySelectorAll("[data-en]").forEach((element) => {
      const value = element.dataset[selected.key] || element.dataset.en;
      if (value) element.textContent = value;
    });

    document.querySelectorAll("[data-language]").forEach((button) => {
      button.setAttribute("aria-pressed", String(button.dataset.language === language));
    });

    const title = document.body.dataset[`title${selected.key[0].toUpperCase()}${selected.key.slice(1)}`];
    if (title) document.title = title;

    document.querySelectorAll("a[data-local]").forEach((link) => {
      const url = new URL(link.getAttribute("href"), window.location.href);
      if (language === "en") url.searchParams.delete("lang");
      else url.searchParams.set("lang", language);
      link.setAttribute("href", `${url.pathname.split("/").pop()}${url.search}${url.hash}`);
    });

    if (updateAddress) {
      const url = new URL(window.location.href);
      if (language === "en") url.searchParams.delete("lang");
      else url.searchParams.set("lang", language);
      window.history.replaceState({}, "", url);
    }
  }

  document.querySelectorAll("[data-language]").forEach((button) => {
    button.addEventListener("click", () => applyLanguage(button.dataset.language, true));
  });

  applyLanguage(initial);
})();
