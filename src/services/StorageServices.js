import { Task } from '../domain/Task';

export class LocalStorageService {
    constructor(key = 'tasks') {
        this.key = key;
    }

    getTasks() {
        try {
            const savedTasks = localStorage.getItem(this.key);
            if (!savedTasks) return [];
            
            const rawTasks = JSON.parse(savedTasks);
            return rawTasks.map(t => new Task(t.id, t.text, t.completed, t.createdAt));
        } catch (error) {
            console.error("Error cargando tareas de localStorage:", error);
            return [];
        }
    }

    saveTasks(tasks) {
        try {
            localStorage.setItem(this.key, JSON.stringify(tasks));
        } catch (error) {
            console.error("Error guardando tareas en localStorage:", error);
            throw new Error("No se pudo persistir la información.");
        }
    }
}