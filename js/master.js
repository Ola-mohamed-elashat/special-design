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


//Swith Random Background
(() => {
    const randombackEl = document.querySelectorAll(".random-backgrounds span")
    randombackEl.forEach(span => {
        span.addEventListener("click", (e) => {
            e.target.parentElement.querySelectorAll(".active").forEach(element => {
                element.classList.remove("active");
            })
            e.target.classList.add("active");
        });
    });
})();








(() => {
    //Select landingpage Element
    const landingpage = document.querySelector(".landing-page");

    //Get Array Of Imgs
    const imgsArray = ["01.jpg", "02.jpg", "03.jpg", "04.jpg", "05.jpg"];

    setInterval(() => {
        // Get Random Number
        const randomNumber = Math.floor(Math.random() * imgsArray.length);

        //Ghange backgroundImage Image Url
        landingpage.style.backgroundImage = 'url("imgs/' + imgsArray[randomNumber] + '")'
    }, 10000);
})();
