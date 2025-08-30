//To make the modal(images in the gallery) appear bigger(pop up)//
const images = document.querySelectorAll(".images img");
const modal = document.querySelector(".modal");
const modalImg = document.querySelector(".modalImg");
const modalTxt = document.querySelector(".modalTxt");
const close = document.querySelector(".close");


//To make the modal(images in the gallery) appear bigger(pop up)//
images.forEach((image) => {
  image.addEventListener("click", () => {
    modalImg.src = image.src;
    modalTxt.innerHTML = image.alt;
    modal.classList.add("appear");
      
//addeventlistner function making using javaScript//
    close.addEventListener("click", () => {
      modal.classList.remove("appear");
    });
  });
});