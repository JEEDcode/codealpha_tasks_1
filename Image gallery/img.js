const gallery =
document.getElementById("gallery");

const lightbox =
document.getElementById("lightbox");

const lightboxImg =
document.getElementById("lightboxImg");

const caption =
document.getElementById("caption");

const searchBox =
document.getElementById("searchBox");

const category =
document.getElementById("category");

let images = [];
let currentIndex = 0;
let zoom = 1;
let slide;


const categories = ["Nature", "City", "Animals"];
    for (let i = 1; i <= 120; i++) {
     let category = categories[i % categories.length];


    images.push({
        id: i,
        src: `https://picsum.photos/500/350?random=${i}`,
        title: `${category} Image ${i}`,
        category: category
    });
}

displayImages(images);

function displayImages(data) {

    gallery.innerHTML = "";

    data.forEach((img, index) => {

        const card =
        document.createElement("div");

        card.className = "card";

        card.innerHTML = `
        <img src="${img.src}"
             loading="lazy">

        <p>${img.title}</p>
        `;

        card.onclick = () =>
        openLightbox(index);

        gallery.appendChild(card);
    });
}

function openLightbox(index) {

    currentIndex = index;

    lightbox.style.display =
    "flex";

    lightboxImg.src =
    images[index].src;

    caption.innerHTML =
    images[index].title;
}

document.querySelector(".close")
.onclick = () =>
lightbox.style.display =
"none";

document.getElementById("nextBtn")
.onclick = () =>
nextImage();

document.getElementById("prevBtn")
.onclick = () =>
prevImage();

function nextImage() {

    currentIndex++;

    if (currentIndex >= images.length)
        currentIndex = 0;

    updateImage();
}

function prevImage() {

    currentIndex--;

    if (currentIndex < 0)
        currentIndex =
        images.length - 1;

    updateImage();
}

function updateImage() {

    lightboxImg.src =
    images[currentIndex].src;

    caption.innerHTML =
    images[currentIndex].title;
}

/* Search */

searchBox.addEventListener(
"keyup",
function () {

    const value =
    this.value.toLowerCase();

    const filtered =
    images.filter(img =>
        img.title
        .toLowerCase()
        .includes(value)
    );

    displayImages(filtered);
});

/* Category Filter */

category.addEventListener(
"change",
function () {

    if (this.value === "all") {
        displayImages(images);
        return;
    }

    const filtered =
    images.filter(img =>
        img.category ===
        this.value
    );

    displayImages(filtered);
});

/* Zoom */

document.getElementById("zoomIn")
.onclick = () => {

    zoom += 0.2;

    lightboxImg.style.transform =
    `scale(${zoom})`;
};

document.getElementById("zoomOut")
.onclick = () => {

    zoom -= 0.2;

    if (zoom < 1)
        zoom = 1;

    lightboxImg.style.transform =
    `scale(${zoom})`;
};

/* Slideshow */

document.getElementById("slideBtn")
.onclick = function () {

    if (slide) {

        clearInterval(slide);
        slide = null;
        this.innerHTML =
        "Start Slideshow";

    }
    else {

        slide =
        setInterval(
            nextImage,
            3000
        );

        this.innerHTML =
        "Stop Slideshow";
    }
};