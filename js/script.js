let isSorted = false;
let todos = [];
function addTodo() {
    const todoInput = document.getElementById('todo-input');
    const todoDate = document.getElementById('todo-date');
     if (todoInput.value.trim() === '' || todoDate.value === '') {
        alert('Please enter both a todo item and a due date.');
    } else {
        const newTodo = {
            todo: todoInput.value.trim(),
            date: todoDate.value
        };
        todos.push(newTodo);
        todoInput.value = '';
        todoDate.value = '';
        isSorted = false;
        const btn = document.getElementById('filter-btn')
        if (btn) btn.innerHTML.Text = "Filter Kegiatan";
        renderTodos();

    }
}
function renderTodos( data = todos) {
    const todoList = document.getElementById('todo-list');
    todoList.innerHTML = '';

    if (data.length === 0) {
        todoList.innerHTML = '<li class="text-center p-2"> Gaada Kerjaan Masih, Pengangguran Nih Boss! </li>'; return;
    }
    data.forEach((item, _) => {
        todoList.innerHTML += `
        <li class="text-center p-2">
            <p class="text-2xl">${item.todo} <span class="text-sm text-gray-500">(${item.date})</span></p>
            <hr />
        </li>`;
    });
}


function deleteAllTodos() {
    todos = [];
    renderTodos();
}


function toggleFilter() {
    const btn = document.getElementById('filter-btn');
    
    if (isSorted == false) {
        const urut = [...todos].sort((a,b) => new Date(a.date) - new Date(b.date));
        

        renderTodos(urut); 
        
        btn.innerText = "Tampilkan Awal";
        isSorted = true;
    } else {
        renderTodos(todos); 
        btn.innerText = "Filter Kegiatan";
        isSorted = false;
    }
}
