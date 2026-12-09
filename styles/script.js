console.log("Hello Skylar!");

const photoDialog = document.querySelector("dialog.photo-dialog");
const closeButton = document.querySelector("dialog.photo-dialog .close-dialog");

closeButton.addEventListener("click", function () {
    photoDialog.close();
});

const photoButtons = document.querySelectorAll(".photo-grid button");
const dialogImage = document.querySelector(".photo-dialog img");

photoButtons.forEach(function (button) {
    const thumbnail = button.querySelector("img");
    button.addEventListener("click", function () {
        dialogImage.src = thumbnail.src;
        dialogImage.alt = thumbnail.alt;
        photoDialog.showModal();
    });
})

const travelDialog = document.querySelector("dialog.travel-dialog");
const closeButton2 = document.querySelector("dialog.travel-dialog .close-dialog");

closeButton2.addEventListener("click", function () {
    travelDialog.close();
});

const travelButtons = document.querySelectorAll(".travel-secondgrid button");
const travelDialogImage = document.querySelector(".travel-dialog img");

travelButtons.forEach(function (button) {
    const thumbnail = button.querySelector("img");
    button.addEventListener("click", function () {
        travelDialogImage.src = thumbnail.src;
        travelDialogImage.alt = thumbnail.alt;
        travelDialog.showModal();
    });
})


