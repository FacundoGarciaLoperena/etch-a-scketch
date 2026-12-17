function addSquares(number) {
  const container = document.querySelector("#container");
  const widthContainer = parseFloat(container.clientWidth);
  for (let i = 0; i < number ** 2; i++) {
    const square = document.createElement("div");
    square.style.width = `${widthContainer / number}px`;
    square.addEventListener("mouseenter", () => {
      square.style.backgroundColor = "red";
    });
    square.classList.toggle("square");
    container.append(square);
  }
}

addSquares(16);
const btn = document.querySelector("button");

btn.addEventListener("click", () => {
  let size = Number(prompt("How many squares per side should the grid have"));
  if (size > 100 || size < 1) {
    alert(
      "Please choose a number between 1 and 100 so your pc does not explode",
    );
    return;
  }
  const squares = document.querySelectorAll(".square");
  squares.forEach((square) => {
    square.remove();
  });
  addSquares(size);
});
