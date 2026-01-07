/**
 * @fileoverview En enkel PWA Todo-applikation med offline-stöd och installationsmöjlighet.
 * @author Mattias Dahlgren, mattias.dahlgren@miun.se
 * @version 2.0
 */

/**
 * Todos-arrayen som innehåller alla uppgifter.
 * Laddas från localStorage vid start eller initieras som en tom array.
 * @type {Array<Object>}
 * @property {number} id - Unik identifierare för todo-uppgiften
 * @property {string} text - Todo-uppgiftens text
 * @property {boolean} completed - Om uppgiften är avklarad eller inte
 */
let todos = JSON.parse(localStorage.getItem("todos")) || [];

/**
 * Initialiserar applikationen genom att rendera todos och uppdatera online-status.
 */
renderTodos();

// Lägg till händelsehanterare för knappen
document.getElementById("addTodoBtn").addEventListener("click", addTodo);

/**
 * Lägger till en händelselyssnare för att hantera Enter-tangent i input-fältet.
 */
document.getElementById("todoInput").addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
        addTodo();
    }
});

/**
 * Lägger till en ny todo-uppgift i listan.
 * Hämtar text från input-fältet, skapar ett nytt todo-objekt,
 * sparar till localStorage och uppdaterar gränssnittet.
 */
function addTodo() {
    const input = document.getElementById("todoInput");
    const text = input.value.trim();

    if (text) {
        // Ny todo-uppgift med unik id
        const todo = {
            id: Date.now(),
            text,
            completed: false,
        };

        todos.push(todo);
        saveTodos();
        renderTodos();
        input.value = "";
    }
}

/**
 * Växlar mellan avklarad/ej avklarad status för en todo-uppgift.
 * @param {number} id - Identifieraren för den todo-uppgift som ska ändras
 */
function toggleTodo(id) {
    const todo = todos.find((t) => t.id === id);

    if (todo) {
        todo.completed = !todo.completed;
        saveTodos();
        renderTodos();
    }
}

/**
 * Sparar todos-arrayen till localStorage för persistens.
 */
function saveTodos() {
    localStorage.setItem("todos", JSON.stringify(todos));
}

/**
 * Renderar todos-listan i DOM:en.
 * Skapar ett element för varje todo och lägger till i listan.
 */
function renderTodos() {
    const todoList = document.getElementById("todoList");
    todoList.innerHTML = "";

    todos.forEach((todo) => {
        const div = document.createElement("div");
        div.className = `todo-item ${todo.completed ? "completed" : ""}`;
        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = todo.completed;
        checkbox.addEventListener("change", () => toggleTodo(todo.id));

        const span = document.createElement("span");
        span.textContent = todo.text;

        div.appendChild(checkbox);
        div.appendChild(span);
        todoList.appendChild(div);
    });
}