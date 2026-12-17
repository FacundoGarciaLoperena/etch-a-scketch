for (let i = 0; i < 16; i++) {
  const square = document.createElement("div");
  square.style.width = "24px";
  square.style.height = "24px";
  square.addEventListener("hover", () => {
    square.style.backgroundColor = "red";
  });
}
