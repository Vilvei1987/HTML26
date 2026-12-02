// Hae tehtävät localStoragesta
export function loadTasks() {
    const tehtavat = localStorage.getItem("tehtavat");

    return tehtavat ? JSON.parse(tehtavat) : [];
}

// Tallenna tehtävät localStorageen
export function saveTasks(tehtavat) {
    localStorage.setItem("tehtavat", JSON.stringify(tehtavat));
}
