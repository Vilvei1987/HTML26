
let tasks = [];

// Asetetaan ladatut tehtävät käyttöön
export function setTasks(ladatutTehtavat) {
  tasks = ladatutTehtavat;
}

// Palautetaan tehtävät
export function getTasks() {
  return tasks;
}

// Uuden tehtävän lisääminen
export function addTask(text) {
  const task = {
    id: crypto.randomUUID(),
    text: text,
    completed: false,
  };

  tasks.push(task);
}

// Tehtävän tilan vaihtaminen
export function toggleTask(id) {
  const task = tasks.find((task) => task.id === id);

  if (task) {
    task.completed = !task.completed;
  }
}

// Tehtävän poistaminen
export function deleteTask(id) {
  tasks = tasks.filter((task) => task.id !== id);
}
