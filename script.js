function goTo(page) {
    window.location.href = page;
}

/* Galerija slika */
let slike = [
"galerija_slike/ja.jpg",
"galerija_slike/zalazak.jpg",
"galerija_slike/drugarice.jpg",
"galerija_slike/hrana.jpg",
"galerija_slike/putovanje.jpg"
];

let index = 0;

function showImage() {
    document.getElementById("galerijaSlika").src = slike[index];
}

function nextImage() {
    index++;
    if (index >= slike.length) index = 0;
    showImage();
}

function prevImage() {
    index--;
    if (index < 0) index = slike.length - 1;
    showImage();
}
