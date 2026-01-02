/* ========================== toggle style switcher =========================== */
const styleSwitcherToggle = document.querySelector(".style-switcher-toggler");
styleSwitcherToggle.addEventListener("click", () => {
    document.querySelector(".style-switcher").classList.toggle("open");
})
// hide style - switcher on scroll
window.addEventListener("scroll", () => {
    if(document.querySelector(".style-switcher").classList.contains("open"))
    {
        document.querySelector(".style-switcher").classList.remove("open");
    }
})
/* ========================== theme colors =========================== */
const alternateStyles = document.querySelectorAll(".alternate-style");
function setActiveStyle(color)
{
    alternateStyles.forEach((style) => {
        if(color === style.getAttribute("title"))
        {
            style.removeAttribute("disabled");
        }
        else
        {
            style.setAttribute("disabled","true");
        }
    })
}
/* ========================== theme light and dark mode =========================== */
const dayNight = document.querySelector(".day-night");
const modeText = document.querySelector(".mode-text");

dayNight.addEventListener("click", () => {
    const icon = dayNight.querySelector("i");
    
    // Toggle icon
    if (icon.classList.contains("fa-moon")) {
        icon.classList.remove("fa-moon");
        icon.classList.add("fa-sun");
        modeText.textContent = "Light Mode";
    } else {
        icon.classList.remove("fa-sun");
        icon.classList.add("fa-moon");
        modeText.textContent = "Dark Mode";
    }
    
    // Toggle dark mode
    document.body.classList.toggle("dark");
});

window.addEventListener("load", () => {
    const icon = dayNight.querySelector("i");
    if(document.body.classList.contains("dark")) {
        icon.classList.remove("fa-moon");
        icon.classList.add("fa-sun");
        modeText.textContent = "Light Mode";
    } else {
        icon.classList.remove("fa-sun");
        icon.classList.add("fa-moon");
        modeText.textContent = "Dark Mode";
    }
});