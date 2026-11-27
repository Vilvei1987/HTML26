function loadSettings() {
    const oletusAsetukset = {
        theme: "dark",
        language: "fi",
        notifications: true
    };

    const raw = localStorage.getItem("settings");

    if (raw === null) {
        return oletusAsetukset;
    }

    try {
        const parsed = JSON.parse(raw);

        if (
            typeof parsed !== "object" ||
            parsed === null ||
            Array.isArray(parsed) ||
            !("theme" in parsed) ||
            !("language" in parsed) ||
            !("notifications" in parsed)
        ) {
            throw new Error("Virheelliset asetukset");
        }

        return parsed;

    } catch (error) {
        console.error("Asetusten lukeminen epäonnistui:", error);
        return oletusAsetukset;
    }
}
