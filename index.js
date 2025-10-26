import { series } from "./data.js";
var table = document.getElementById("series-body");
function hacerTable() {
    series.forEach(function (serie) {
        var row = document.createElement("tr");
        row.innerHTML = "<td>".concat(serie.id, "</td>\n                        <td><a href=\"").concat(serie.linkedTo, "\">").concat(serie.title, "</a></td>\n                        <td>").concat(serie.channel, "</td>\n                        <td>").concat(serie.seasons, "</td>");
        table.appendChild(row);
    });
}
function calcularPromedioSeasons() {
    var totalSeasons = 0;
    series.forEach(function (serie) {
        totalSeasons += serie.seasons;
    });
    return totalSeasons / series.length;
}
function displayPromedioSeasons() {
    var promedio = calcularPromedioSeasons();
    var promedioElement = document.getElementById("seasons-avg");
    promedioElement.innerText = promedio.toFixed();
}
hacerTable();
displayPromedioSeasons();
//# sourceMappingURL=index.js.map