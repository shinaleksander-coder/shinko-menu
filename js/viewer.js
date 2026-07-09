import * as pdfjsLib from "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/4.10.38/pdf.min.mjs";

pdfjsLib.GlobalWorkerOptions.workerSrc =
    "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/4.10.38/pdf.worker.min.mjs";

window.MenuViewer = class {

    constructor(containerId) {

        this.container = document.getElementById(containerId);

        this.pdf = null;

    }

    async load(pdfPath) {

        const loadingTask = pdfjsLib.getDocument(pdfPath);

        this.pdf = await loadingTask.promise;

        this.container.innerHTML = "";

        for (let i = 1; i <= this.pdf.numPages; i++) {

            await this.renderPage(i);

        }

    }

    async renderPage(number){

        const page = await this.pdf.getPage(number);

        const viewport = page.getViewport({ scale: 1 });

        const containerWidth = Math.min(window.innerWidth * 0.96, 900);

        const scale = containerWidth / viewport.width;

        const scaledViewport = page.getViewport({
            scale
        });

        const canvas = document.createElement("canvas");

        canvas.className = "page";

        canvas.width = scaledViewport.width;
        canvas.height = scaledViewport.height;

        const ctx = canvas.getContext("2d");

        await page.render({

            canvasContext: ctx,
            viewport: scaledViewport

        }).promise;

        this.container.appendChild(canvas);

    }

}