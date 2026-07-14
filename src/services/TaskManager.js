import { Task } from '../domain/Task';

export class TaskManager {
    constructor(storageService) {
        this.storage = storageService;
        this.tasks = this.storage.getTasks();
        this.currentFilter = 'all';
    }

    addTask(text) {
        const nextId = this.tasks.length > 0 ? Math.max(...this.tasks.map(t => t.id)) + 1 : 1;
        const newTask = new Task(nextId, text);
        this.tasks.push(newTask);
        this.storage.saveTasks(this.tasks);
        return newTask;
    }

    toggleTask(id) {
        const task = this.tasks.find(t => t.id === id);
        if (task) {
            task.toggle();
            this.storage.saveTasks(this.tasks);
        }
    }

    deleteTask(id) {
        this.tasks = this.tasks.filter(t => t.id !== id);
        this.storage.saveTasks(this.tasks);
    }

    setFilter(filter) {
        this.currentFilter = filter;
    }

    getFilteredTasks() {
        if (this.currentFilter === 'active') return this.tasks.filter(t => !t.completed);
        if (this.currentFilter === 'completed') return this.tasks.filter(t => t.completed);
        return this.tasks;
    }

    getStats() {
        const total = this.tasks.length;
        const completed = this.tasks.filter(t => t.completed).length;
        return {
            total,
            completed,
            active: total - completed
        };
    }
}