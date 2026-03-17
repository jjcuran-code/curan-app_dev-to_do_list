document.addEventListener('DOMContentLoaded', () => {
    const taskForm = document.getElementById('task-form');
    const taskInput = document.getElementById('task-input');
    const taskList = document.getElementById('task-list');

    // Add new task
    taskForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const taskText = taskInput.value.trim();
        if (taskText) {
            addTask(taskText);
            taskInput.value = '';
        }
    });

    // Add task to list
    function addTask(text) {
        const li = document.createElement('li');
        li.className = 'task-item';
        li.innerHTML = `
            <span>${text}</span>
            <div class="task-actions">
                <button class="complete">Complete</button>
                <button class="delete">Delete</button>
            </div>
        `;
        taskList.appendChild(li);
    }

    // Handle complete and delete
    taskList.addEventListener('click', (e) => {
        if (e.target.classList.contains('complete')) {
            const item = e.target.closest('.task-item');
            item.classList.toggle('completed');
        }
        if (e.target.classList.contains('delete')) {
            const item = e.target.closest('.task-item');
            item.remove();
        }
    });
});
