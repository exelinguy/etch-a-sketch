function getRandomRgb() {
  // Returns [r, g, b] each from 0-255
  return [
    Math.floor(Math.random() * 256),
    Math.floor(Math.random() * 256),
    Math.floor(Math.random() * 256),
  ];
}

function darkenRgb([r, g, b], percent) {
  // percent: 0 (no darken), 1 (fully dark)
  return [
    Math.round(r * (1 - percent)),
    Math.round(g * (1 - percent)),
    Math.round(b * (1 - percent)),
  ];
}

document.getElementById("new-grid-btn").onclick = function getValidGridSize() {
  const container = document.getElementById("container");
  container.innerHTML = "";
  let gridSize;
  do {
    const input = prompt("Enter number of squares per side (16-100):", "16");
    gridSize = parseInt(input, "16");
    if (gridSize < 16 || gridSize > 100) {
      alert("Please enter a valid number between 16 and 100.");
      gridSize = undefined;
    }
  } while (gridSize === undefined);
  return createGrid(gridSize);
};

function createGrid(gridSize) {
  const cellPercent = 100 / gridSize;
  const container = document.getElementById("container");
  container.innerHTML = "";
  for (let i = 0; i < gridSize * gridSize; i++) {
    const cell = document.createElement("div");
    cell.style.flex = `1 0 ${cellPercent}%`;
    cell.style.aspectRatio = "1 / 1"; // Ensures perfect square
    cell.style.border = "1px solid rgba(255,255,255,0.3)";
    cell.style.boxSizing = "border-box";
    cell.dataset.darken = 0;

    cell.addEventListener("mouseover", function () {
      let darkenLevel = parseInt(cell.dataset.darken, 10);
      if (darkenLevel === 0) {
        // On first hover, pick and store a random color
        const rgb = getRandomRgb();
        cell.dataset.rgb = rgb.join(",");
        cell.style.background = `rgb(${rgb.join(",")})`;
        cell.dataset.darken = 1;
      } else if (darkenLevel < 10) {
        // On subsequent hovers, darken 10% more each time
        const rgb = cell.dataset.rgb.split(",").map(Number);
        const percent = darkenLevel / 10;
        const newRgb = darkenRgb(rgb, percent);
        cell.style.background = `rgb(${newRgb.join(",")})`;
        cell.dataset.darken = darkenLevel + 1;
      }
      // Optionally, lock to black when max darkened
      if (parseInt(cell.dataset.darken, 10) >= 10) {
        cell.style.background = `rgb(0,0,0)`;
      }
    });
    container.appendChild(cell);
  }
}

createGrid("16");
