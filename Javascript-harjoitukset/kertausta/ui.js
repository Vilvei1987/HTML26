// Näytä tehtävät sivulla
export function renderTasks(tehtavat) {

    const lista = document.querySelector("#lista");

    // Tyhjennä lista
    lista.textContent = "";

    // Käy tehtävät läpi
    tehtavat.forEach(function(tehtava, indeksi) {

        const li = document.createElement("li");

        li.textContent = tehtava;

        // Luo poistopainike
        const nappi = document.createElement("button");

        nappi.textContent = "Poista";
        nappi.dataset.indeksi = indeksi;

        li.appendChild(nappi);

        lista.appendChild(li);

    });
}
