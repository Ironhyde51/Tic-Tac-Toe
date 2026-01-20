

let fields = [
    null,
    null,
    null,
    null,
    null,
    null,
    null,
    null,
    null
];


let currentPlayer = "circle";


function init() {
    render();
};
 

function render() {
  const container = document.getElementById("container");

  let html = "<table>";

  for (let i = 0; i < 3; i++) {
    html += "<tr>";

    for (let j = 0; j < 3; j++) {
      const index = i * 3 + j;
      html += `<td onclick="handleClick(this, ${index})"></td>`;
    }

    html += "</tr>";
  }

  html += "</table>";
  container.innerHTML = html;
}


function handleClick(td, index) {

  if (fields[index] !== null) return;

  if (currentPlayer === "circle") {
    fields[index] = "circle";
    td.innerHTML = generateCircleSVG();
    td.classList.add("circle");
    currentPlayer = "cross";
  } else {
    fields[index] = "cross";
    td.innerHTML = generateCrossSVG();
    td.classList.add("cross");
    currentPlayer = "circle";
  }

  td.onclick = null;
}


const ICON_SIZE = 120;
const STROKE = 15;


function generateCircleSVG() {
  const color = '#00B0EF';
  const center = ICON_SIZE / 2;
  const radius = center - STROKE; 

  return `
    <svg width="${ICON_SIZE}" height="${ICON_SIZE}" viewBox="0 0 ${ICON_SIZE} ${ICON_SIZE}">
      <circle cx="${center}" cy="${center}" r="${radius}"
        stroke="${color}"
        stroke-width="${STROKE}"
        fill="none"
        stroke-linecap="round">

        <animate attributeName="stroke-dasharray"
                 from="0 ${2 * Math.PI * radius}"
                 to="${2 * Math.PI * radius} 0"
                 dur="0.5s"
                 fill="freeze" />
      </circle>
    </svg>
  `;
}


function generateCrossSVG() {
  const color = '#FFC000';

  return `
    <svg width="${ICON_SIZE}" height="${ICON_SIZE}" viewBox="0 0 ${ICON_SIZE} ${ICON_SIZE}">
      <line x1="${STROKE}" y1="${STROKE}"
            x2="${ICON_SIZE - STROKE}" y2="${ICON_SIZE - STROKE}"
            stroke="${color}" stroke-width="${STROKE}" stroke-linecap="round">
        <animate attributeName="x2" from="${STROKE}" to="${ICON_SIZE - STROKE}" dur="0.5s" />
        <animate attributeName="y2" from="${STROKE}" to="${ICON_SIZE - STROKE}" dur="0.5s" />
      </line>

      <line x1="${ICON_SIZE - STROKE}" y1="${STROKE}"
            x2="${STROKE}" y2="${ICON_SIZE - STROKE}"
            stroke="${color}" stroke-width="${STROKE}" stroke-linecap="round">
        <animate attributeName="x2" from="${ICON_SIZE - STROKE}" to="${STROKE}" dur="0.5s" />
        <animate attributeName="y2" from="${STROKE}" to="${ICON_SIZE - STROKE}" dur="0.5s" />
      </line>
    </svg>
  `;
}