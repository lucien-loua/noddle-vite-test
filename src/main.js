const button = document.querySelector("#count");
let n = 0;

button?.addEventListener("click", () => {
  n += 1;
  button.textContent = `Clicked ${n} time${n === 1 ? "" : "s"}`;
});
