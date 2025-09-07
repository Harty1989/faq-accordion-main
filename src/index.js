"use strict";

const plus = document.querySelectorAll("h2");

const imgPlus = document.querySelectorAll('img[alt="icon-plus"]');
const imgMinus = document.querySelectorAll('img[alt="icon-minus"]');

function openAnswer(event) {
  event.target.nextElementSibling.classList.toggle("hidden");
  event.target.nextElementSibling.nextElementSibling.classList.toggle("hidden");
  event.target.parentElement.nextElementSibling.classList.toggle("hidden");
}

imgPlus.forEach((img) => {
  img.addEventListener("click", function (event) {
    event.target.classList.toggle("hidden");
    event.target.nextElementSibling.classList.toggle("hidden");
    event.target.parentElement.nextElementSibling.classList.toggle("hidden");
  });
});

imgMinus.forEach((img) => {
  img.addEventListener("click", function (event) {
    event.target.classList.toggle("hidden");
    event.target.previousElementSibling.classList.toggle("hidden");
    event.target.parentElement.nextElementSibling.classList.toggle("hidden");
  });
});

plus.forEach((p) => {
  p.addEventListener("click", openAnswer);
});
