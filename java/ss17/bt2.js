const intialTodos = [
    { id: 1, task: "Mua banh chung", done: false },
    { id: 2, task: "Don nha đón Tết", done: false },
    { id: 3, task: "Goi banh chung", done: false },
    { id: 4, task: "Trang tri nha cứa bang hoa mai, hoa dao", done: false },
    { id: 5, task: "Mua phong bao li xi", done: false },
    { id: 6, task: "Chuẩn bị mâm ngũ quả", done: false },
];

let todos = JSON.parse(localStorage.getItem("myTodos"));

if (!todos) {
    todos = intialTodos;
    localStorage.setItem("myTodos", JSON.stringify(todos));
}

function renderTodos() {
    let html = "";
    todos.array.forEach((todo, index) => {
        html += `
        <div class="item ${todo.done ? "done" : ""}" onclick="toggle(${index})">
            <div class="icon">
                ${todo.done ? "✔" : ""}
            </div>
            ${todo.task}
        </div>
        `;
    });

    document.getElementById("todoList").innerHTML = html;
};


function toggle(index){
    todos[index].done = !todos[index].done;

            localStorage.setItem("myTodos", JSON.stringify(todos));

            renderTodos();
}

renderTodos();