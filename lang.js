// script.js
const translations = {
    en: {
        welcome: "Welcome to Merciful God Church",
        mission: "Sharing the Word of God with love",
        sermonTitle: "Watch Our Service Live"
    },

    fr: {
        welcome: "Bienvenue à l'Église Merciful God",
        mission: "Partager la Parole de Dieu avec amour",
        sermonTitle: "Regardez notre culte en direct"
    },

    ln: {
        welcome: "Boyei malamu na Lingomba Merciful God",
        mission: "Kokabola Liloba ya Nzambe na bolingo",
        sermonTitle: "Tala mosala na biso na direct"
    },

    sw: {
        welcome: "Karibu Kanisa la Merciful God",
        mission: "Kushiriki Neno la Mungu kwa upendo",
        sermonTitle: "Tazama ibada yetu mubashara"
    }
};
function setLanguage(lang) {
    document.querySelectorAll("[data-key]").forEach(element => {
        const key = element.getAttribute("data-key");
        if (translations[lang] && translations[lang][key]) {
            element.textContent = translations[lang][key];
        }
    });

    // Save language choice
    localStorage.setItem("language", lang);
}
document.addEventListener("DOMContentLoaded", () => {
    const savedLang = localStorage.getItem("language") || "en";
    setLanguage(savedLang);
});
