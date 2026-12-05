const giftButtons = [...document.querySelectorAll(".orbit-gift")];

giftButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const hint = document.getElementById(button.getAttribute("aria-controls"));
    button.setAttribute("aria-expanded", "true");
    hint.hidden = false;
  });
});
