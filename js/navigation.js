
/* ==========================================
   ONLY YOU — NAVIGATION CONTROLLER
========================================== */

const Navigation = (() => {

    const views = document.querySelectorAll(".view");

    const viewMap = {
        login: "loginView",
        envelope: "envelopeView",
        letter: "letterView",
        home: "homeView",
        games: "gamesView",
        song: "songView",
        letters: "lettersView",
        special: "specialView"
    };

    let currentView = "login";

    function show(name) {

        const targetId = viewMap[name];

        if (!targetId) {
            console.error("Page not found:", name);
            return;
        }

        views.forEach(view => {
            view.classList.remove("active");
        });

        const target = document.getElementById(targetId);

        target.classList.remove("hidden");
        target.classList.add("active");

        currentView = name;

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    }

    function current() {
        return currentView;
    }

    document.addEventListener("click", event => {

        const button = event.target.closest("[data-go]");

        if (!button) return;

        const destination = button.dataset.go;

        show(destination);

    });

    return {
        show,
        current
    };

})();

window.Navigation = Navigation;
