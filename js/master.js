(() => {
    //check if there's local Storage coloroption
    let mainColors = localStorage.getItem("color-option");

    if (mainColors !== null) {
        document.documentElement.style.setProperty('--min-color', (mainColors));
        //remove active class from all colors list item
        document.querySelectorAll(".colors-list li").forEach(element => {
            element.classList.remove("active");
            if (element.dataset.color === mainColors) {
                element.classList.add("active");
            }
        });

    }
})();

// Toggle Spin class On Icon
(() => {
    const settingBox = document.querySelector(".Settings-box");
    const settingBoxButton = document.querySelector(".toggle-Settings");
    const icon = document.querySelector(".icon");

    settingBoxButton.addEventListener("click", () => {
        icon.classList.toggle("fa-spin");
        settingBox.classList.toggle("open");
    });
})();
//Swith Colors
(() => {
    const colorsli = document.querySelectorAll(".colors-list li")
    colorsli.forEach(li => {
        li.addEventListener("click", (e) => {
            document.documentElement.style.setProperty('--min-color', e.target.dataset.color)
            localStorage.setItem("color-option", e.target.dataset.color);
            e.target.parentElement.querySelectorAll(".active").forEach(element => {
                element.classList.remove("active");
            })
            e.target.classList.add("active");
        });
    });
})();

(() => {
    let backgroundInterval;
    const randombackEl = document.querySelectorAll(".random-backgrounds span");
    function getStateFromStroage() {
        return window.localStorage.getItem("random-background") || 'yes';
    }
    function getActiveImage() {
        return window.localStorage.getItem("active-img") || '01.jpg';
    }

    (() => {
        randombackEl.forEach((e) => {
            e.classList.remove("active");
            if (e.dataset.backgrounds === getStateFromStroage()) {
                e.classList.add("active");
            }
        })
    })();

    (() => {
        const landingpage = document.querySelector(".landing-page");
        landingpage.style.backgroundImage = 'url("imgs/' + getActiveImage() + '")'
    })();

    //Select landingpage Element
    function randomizeImgs() {
        const landingpage = document.querySelector(".landing-page");
        const imgsArray = ["01.jpg", "02.jpg", "03.jpg", "04.jpg", "05.jpg"];

        backgroundInterval = setInterval(() => {
            // Get Random Number
            const randomNumber = Math.floor(Math.random() * imgsArray.length);
            window.localStorage.setItem("active-img", imgsArray[randomNumber])
            //Ghange backgroundImage Image Url
            landingpage.style.backgroundImage = 'url("imgs/' + getActiveImage() + '")'

        }, 1000);

    }
    //Swith Random Background
    function setValueInStorage() {
        randombackEl.forEach(span => {
            span.addEventListener("click", (e) => {
                e.target.parentElement.querySelectorAll(".active").forEach(element => {
                    element.classList.remove("active");
                })
                e.target.classList.add("active");
                window.localStorage.setItem("random-background", e.target.dataset.backgrounds);
                isRandom();
            });
        });
    }

    function isRandom() {
        getStateFromStroage() === 'yes'
            ? randomizeImgs()
            : clearInterval(backgroundInterval);
    }
    isRandom();
    setValueInStorage();
})();
//select skills selector

(() => {
    const ourSkills = document.querySelector(".skills");

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const allSkills = document.querySelectorAll(".skill-box .skill-progress span");
            allSkills.forEach(skill => skill.style.width = skill.dataset.progress);
        })
    }, {
        scrollMargin: "-400px",
    });

    observer.observe(ourSkills);
})();

//create popup with the imge
(() => {
    let ourGallery = document.querySelectorAll(".gallery img");

    ourGallery.forEach(img => {
        img.addEventListener('click', (e) => {

            //create overlay element

            let overlay = document.createElement("div");

            overlay.className = 'popup-overlay';

            document.body.appendChild(overlay);
            //create the popup
            let popupBox = document.createElement("div");
            popupBox.className = 'popup-box';
            //create the imge


            if (img.alt !== null) {
                let imgHeading = document.createElement("h3");
                let imgText = document.createTextNode(img.alt);

                imgHeading.appendChild(imgText);

                popupBox.appendChild(imgHeading);

            }
            let popupImage = document.createElement("img");
            popupImage.src = img.src;
            popupBox.appendChild(popupImage);

            document.body.appendChild(popupBox);

            //create the close span
            let closeButton = document.createElement("span");
            let closeButtonText = document.createTextNode("x");

            closeButton.appendChild(closeButtonText);

            closeButton.className = 'close-button';

            popupBox.appendChild(closeButton);
        })
    });
    // close popup
    document.addEventListener("click", function (e) {

        if (
            e.target.className == "close-button" ||
            e.target.className == "popup-overlay"
        ) {

            document.querySelector(".popup-box").remove();
            document.querySelector(".popup-overlay").remove();

        }
    });
})();
//select all Bullets
const allBullets = document.querySelectorAll(".nav-bullets .bullet")
allBullets.forEach(bullet =>{
    bullet.addEventListener("click",(e) =>{
document.querySelector(e.target.dataset.section).scrollIntoView({
    behavior:'smooth'
})
    })
})
