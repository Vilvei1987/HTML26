
const STORAGE_KEY = "todo-tasks";

// Tehtävien lataaminen
export function loadTasks() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    const tasks = saved ? JSON.parse(saved) : [];

    if (!Array.isArray(tasks)) {
      return [];
    }

    return tasks;

  } catch (error) {
    console.error("Lataus epäonnistui:", error);
    return [];
  }
}

// Tehtävien tallentaminen
export function saveTasks(tasks) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}
