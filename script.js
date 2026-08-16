const navLinks = document.querySelectorAll(".nav-link");
const tabPanels = document.querySelectorAll(".tab-panel");
const tabButtons = document.querySelectorAll("[data-tab-button]");
const brandLink = document.querySelector("[data-tab-link]");


function openTab(tabName) {

    tabPanels.forEach((panel) => {
        panel.classList.remove("active");
    });


    navLinks.forEach((link) => {
        link.classList.remove("active");
    });


    const selectedPanel = document.getElementById(tabName);

    const selectedNav = document.querySelector(
        `.nav-link[data-tab="${tabName}"]`
    );


    if (selectedPanel) {
        selectedPanel.classList.add("active");
    }


    if (selectedNav) {
        selectedNav.classList.add("active");
    }


    window.history.replaceState(
        null,
        "",
        `#${tabName}`
    );


    window.scrollTo({
        top: document.querySelector(".tabs-container").offsetTop - 90,
        behavior: "smooth"
    });

}


navLinks.forEach((link) => {

    link.addEventListener("click", () => {

        openTab(
            link.dataset.tab
        );

    });

});


tabButtons.forEach((button) => {

    button.addEventListener("click", () => {

        openTab(
            button.dataset.tabButton
        );

    });

});


brandLink.addEventListener("click", (event) => {

    event.preventDefault();

    openTab("about");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});


const initialTab = window.location.hash.substring(1);


if (
    initialTab &&
    document.getElementById(initialTab)
) {

    openTab(initialTab);

}