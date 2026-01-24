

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

const ICON_SIZE = 120;
const STROKE = 15;


let currentPlayer = "circle";


const WIN_COMBOS = [
  [0, 1, 2], // Reihen
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6], // Spalten
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8], // Diagonalen
  [2, 4, 6]
];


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

  const winnerCombo = checkWinner();
  if (winnerCombo) {
    disableBoard();
    drawWinningLine(winnerCombo);
  }
}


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


function checkWinner() {
  for (const combo of WIN_COMBOS) {
    const [a, b, c] = combo;
    if (fields[a] && fields[a] === fields[b] && fields[a] === fields[c]) {
      return combo; // z.B. [0,4,8]
    }
  }
  return null;
}


function drawWinningLine(combo) {
  // altes Overlay entfernen, falls vorhanden
  const old = document.getElementById("winOverlay");
  if (old) old.remove();

  const container = document.getElementById("container");
  const tds = container.querySelectorAll("td");

  const [a, , c] = combo; // wir nehmen erstes und letztes Feld
  const rectA = tds[a].getBoundingClientRect();
  const rectC = tds[c].getBoundingClientRect();
  const rectContainer = container.getBoundingClientRect();

  // Mittelpunkt-Koordinaten relativ zum Container
  const x1 = (rectA.left + rectA.width / 2) - rectContainer.left;
  const y1 = (rectA.top + rectA.height / 2) - rectContainer.top;
  const x2 = (rectC.left + rectC.width / 2) - rectContainer.left;
  const y2 = (rectC.top + rectC.height / 2) - rectContainer.top;

  const w = rectContainer.width;
  const h = rectContainer.height;

  // Länge für Animation (Dash)
  const length = Math.hypot(x2 - x1, y2 - y1);

  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("id", "winOverlay");
  svg.setAttribute("class", "win-line");
  svg.setAttribute("width", w);
  svg.setAttribute("height", h);
  svg.setAttribute("viewBox", `0 0 ${w} ${h}`);

  svg.innerHTML = `
    <line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"
      stroke="white"
      stroke-width="10"
      stroke-linecap="round"
      stroke-dasharray="${length}"
      stroke-dashoffset="${length}">
      <animate attributeName="stroke-dashoffset"
               from="${length}" to="0" dur="0.35s" fill="freeze" />
    </line>
  `;

  container.appendChild(svg);
}

function disableBoard() {
  const container = document.getElementById("container");
  container.querySelectorAll("td").forEach(td => td.onclick = null);
}

function restartGame() {
  fields = [
    null, null, null,
    null, null, null,
    null, null, null
  ];

  currentPlayer = "circle";

  const oldLine = document.getElementById("winOverlay");
  if (oldLine) oldLine.remove();

  render();
}
