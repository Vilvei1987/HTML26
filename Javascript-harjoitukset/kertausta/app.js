import { loadTasks, saveTasks } from "./storage.js";
import { renderTasks } from "./ui.js";

// Hae tallennetut tehtävät
let tehtavat = loadTasks();

// Näytä tehtävät sivulla
renderTasks(tehtavat);

// Lisää uusi tehtävä
const lisaaNappi = document.querySelector("#lisaa");
const syote = document.querySelector("#tehtava");

lisaaNappi.addEventListener("click", function() {

    const teksti = syote.value.trim();

    if (teksti === "") {
        return;
    }

    tehtavat.push(teksti);

    saveTasks(tehtavat);
    renderTasks(tehtavat);

    syote.value = "";

});

// Poista tehtävä
const lista = document.querySelector("#lista");

lista.addEventListener("click", function(event) {

    if (event.target.matches("button")) {

        const indeksi = Number(event.target.dataset.indeksi);

        tehtavat.splice(indeksi, 1);

        saveTasks(tehtavat);
        renderTasks(tehtavat);

    }

});
