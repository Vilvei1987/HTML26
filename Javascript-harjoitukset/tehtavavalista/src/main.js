
import {
  setTasks,
  getTasks,
  addTask,
  toggleTask,
  deleteTask
} from "./tasks.js";

import {
  loadTasks,
  saveTasks
} from "./storage.js";

import {
  renderTasks
} from "./taskView.js";

// Päivitetään tehtävälista
function paivitaNakyma() {
  renderTasks(getTasks(), kasitteleTilanVaihto, kasittelePoisto);
}

// Käsitellään tehtävän tilan muuttaminen
function kasitteleTilanVaihto(id) {
  toggleTask(id);

  saveTasks(getTasks());
  paivitaNakyma();
}

// Käsitellään tehtävän poistaminen
function kasittelePoisto(id) {
  deleteTask(id);

  saveTasks(getTasks());
  paivitaNakyma();
}

// Sovelluksen käynnistys
function init() {
  setTasks(loadTasks());
  paivitaNakyma();

  const form = document.getElementById("task-form");
  const input = document.getElementById("task-input");

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const text = input.value.trim();

    if (text === "") {
      return;
    }

    addTask(text);

    saveTasks(getTasks());
    paivitaNakyma();

    input.value = "";
    input.focus();
  });
}

init();
