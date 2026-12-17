function addSquares(number) {
  const container = document.querySelector("#container");
  const widthContainer = parseFloat(container.clientWidth);
  for (let i = 0; i < number ** 2; i++) {
    const square = document.createElement("div");
    square.style.width = `${widthContainer / number}px`;
    square.addEventListener("mouseenter", () => {
      if (square.classList.contains("painted")) {
        square.style.opacity = Number(square.style.opacity) + 0.2;
        return;
      } else {
        square.style.backgroundColor = getRandomColor();
        square.classList.toggle("painted");
        square.style.opacity = 0.2;
      }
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

function getRandomColor() {
  var letters = "0123456789ABCDEF";
  var color = "#";
  for (var i = 0; i < 6; i++) {
    color += letters[Math.floor(Math.random() * 16)];
  }
  return color;
}
