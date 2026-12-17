for (let i = 0; i < 256; i++) {
  const square = document.createElement("div");
  square.style.width = "6.25%";
  square.addEventListener("mouseenter", () => {
    square.style.backgroundColor = "red";
  });
  square.classList.toggle("square");
  document.querySelector("#container").append(square);
}
