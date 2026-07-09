const app = document.getElementById("app");

class App {

    async init() {

        this.showLoader();

        await this.delay(1500);

        await this.openViewer();

        this.initScrollButton();

    }

    showLoader() {

        app.innerHTML = `
            <div class="loader">

                <img
                    class="logo"
                    src="assets/logo.png"
                    alt="SHINKO">

                <div class="loading">
                    ЗАГРУЖАЕМ МЕНЮ
                </div>

                <div class="dots">
                    <div class="dot"></div>
                    <div class="dot"></div>
                    <div class="dot"></div>
                </div>

            </div>
        `;

    }

    async openViewer() {

        document.querySelector(".loader").style.opacity = "0";

        await this.delay(500);

        app.innerHTML = `
            <div id="viewer"></div>

            <button id="scrollTopBtn" title="Наверх">
                ↑
            </button>
        `;

        const viewer = new MenuViewer("viewer");

        await viewer.load("menu/menu.pdf");

    }

    initScrollButton() {

        const checkButton = () => {

            const viewer = document.getElementById("viewer");
            const button = document.getElementById("scrollTopBtn");

            if (!viewer || !button) {

                requestAnimationFrame(checkButton);
                return;

            }

            viewer.addEventListener("scroll", () => {

                if (viewer.scrollTop > 500) {

                    button.classList.add("show");

                } else {

                    button.classList.remove("show");

                }

            });

            button.addEventListener("click", () => {

                viewer.scrollTo({

                    top: 0,
                    behavior: "smooth"

                });

            });

        };

        checkButton();

    }

    delay(ms) {

        return new Promise(resolve => setTimeout(resolve, ms));

    }

}

new App().init();