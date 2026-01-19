let fields = [
    null,
    'cross',
    'circle',
    null,
    null,
    null,
    null,
    null,
    null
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
      const value = fields[index];

      let symbol = "";
      let className = "";

      if (value === "circle") {
        symbol = "O";
        className = "circle";
      }

      if (value === "cross") {
        symbol = "X";
        className = "cross";
      }

      html += `<td class="${className}" onclick="handleClick(${index})">${symbol}</td>`;
    }

    html += "</tr>";
  }

  html += "</table>";
  container.innerHTML = html;
}


