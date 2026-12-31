// OPEN PORTFOLIO WHEN BUTTON IS CLICKED

document.getElementById("enterButton").onclick = function () {

    document.getElementById("introScreen").style.display = "none";

    document.getElementById("portfolioPage").style.display = "block";

    window.scrollTo(0, 0);

};


// SMOOTH SCROLLING FOR NAVIGATION LINKS

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener("click", function (e) {

        const target = document.querySelector(this.getAttribute("href"));

        if (target) {

            e.preventDefault();

            target.scrollIntoView({
                behavior: "smooth"
            });

        }

    });

});


// AUTOMATIC COPYRIGHT YEAR

document.getElementById("year").textContent =
    new Date().getFullYear();


// ACTIVE NAVBAR LINK HIGHLIGHTING

window.addEventListener("scroll", function () {

    const sections = document.querySelectorAll("main section[id]");

    const navLinks = document.querySelectorAll("nav a");

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop;

        if (window.scrollY >= sectionTop - 200) {

            current = section.getAttribute("id");

        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {

            link.classList.add("active");

        }

    });

});