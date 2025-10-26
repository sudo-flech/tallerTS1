import { series } from "./data.js";

const table = document.getElementById("series-body") as HTMLElement;

function hacerTable(): void {
    series.forEach((serie) => {
        const row = document.createElement("tr");
        row.innerHTML = `<td>${serie.id}</td>
                        <td><a href="${serie.linkedTo}">${serie.title}</a></td>
                        <td>${serie.channel}</td>
                        <td>${serie.seasons}</td>`;
        table.appendChild(row);
    });
}

function calcularPromedioSeasons(): number {
    let totalSeasons = 0;
    series.forEach((serie) => {
        totalSeasons += serie.seasons;
    });
    return totalSeasons / series.length;
}

function displayPromedioSeasons(): void {
    const promedio = calcularPromedioSeasons();
    const promedioElement = document.getElementById("seasons-avg") as HTMLElement;
    promedioElement.innerText = promedio.toFixed();
}

hacerTable();
displayPromedioSeasons();