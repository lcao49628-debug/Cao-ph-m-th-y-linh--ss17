const todos = [
    { id: 1, task: "Mua bánh chưng", done: false },
    { id: 2, task: "Dọn nhà đón tết", done: false },
    { id: 3, task: "Gói bánh chưng", done: false },
    { id: 4, task: "Trang trí nhà cửa", done: false },
];

const todoList = document.getElementById("todoList");
const status = document.getElementById("status");

// hien thi danh sach cong viec 

todos.forEach(todo => {
    const div = document.createElement("div");
    div.className = "task";
    div.innerHTML = `
        <span class="icon">🌸</span>
        <span class="text">${todo.task}</span>
        <span class="status">${todo.done ? "Đã làm" : "Chưa làm"}</span>
    `;
    todoList.appendChild(div);
});

// luu vao localStorage 

if (!localStorage.getItem("myTodos")){
    localStorage.setItem("myTodos" , JSON.stringify(todos));
}
//hien thi thong bao footer chan trang 
status.innerHTML="Da luu vao localStorage lan dau tien • Refresh trang để kiểm tra";