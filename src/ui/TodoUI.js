export class TodoUI {
    constructor(taskManager) {
        this.manager = taskManager;
        
        // Elementos del DOM
        this.input = document.getElementById('taskInput');
        this.addBtn = document.getElementById('addBtn');
        this.taskList = document.getElementById('taskList');
        this.statsDiv = document.getElementById('stats');
        this.filterButtons = document.querySelectorAll('.filter-btn');
    }

    init() {
        this.addBtn.onclick = () => this.handleAddTask();
        this.input.onkeypress = (e) => {
            if (e.key === 'Enter') this.handleAddTask();
        };

        this.filterButtons.forEach((btn, index) => {
            btn.onclick = () => {
                this.handleFilterChange(btn.getAttribute('data-filter'), btn);
            };
        });

        this.render();
    }

    handleAddTask() {
        try {
            const text = this.input.value;
            this.manager.addTask(text);
            this.input.value = '';
            this.render();
        } catch (error) {
            alert(error.message); // Captura el ValueError de nuestro dominio
        }
    }

    handleFilterChange(filter, activeButton) {
        this.manager.setFilter(filter);
        this.filterButtons.forEach(btn => btn.classList.remove('active'));
        activeButton.classList.add('active');
        this.render();
    }

    render() {
        this.renderTasks();
        this.renderStats();
    }

    renderTasks() {
        this.taskList.innerHTML = '';
        const filteredTasks = this.manager.getFilteredTasks();

        if (filteredTasks.length === 0) {
            this.taskList.innerHTML = '<p style="text-align: center; color: #999; padding: 20px;">No hay tareas para mostrar</p>';
            return;
        }

        filteredTasks.forEach(task => {
            const taskDiv = document.createElement('div');
            taskDiv.className = `task-item ${task.completed ? 'completed' : ''}`.trim();
            
            taskDiv.innerHTML = `
                <span>${task.text}</span>
                <div class="task-buttons">
                  <button class="complete-btn">${task.completed ? "Reactivar" : "Completar"}</button>
                  <button class="delete-btn">Eliminar</button>
                </div>
            `;

            taskDiv.querySelector('.complete-btn').onclick = () => {
                this.manager.toggleTask(task.id);
                this.render();
            };

            taskDiv.querySelector('.delete-btn').onclick = () => {
                this.manager.deleteTask(task.id);
                this.render();
            };

            this.taskList.appendChild(taskDiv);
        });
    }

    renderStats() {
        const { total, completed, active } = this.manager.getStats();
        this.statsDiv.textContent = `Total: ${total} | Completadas: ${completed} | Activas: ${active}`;
    }
}