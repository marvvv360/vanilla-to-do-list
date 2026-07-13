export class Task {
    constructor(id, text, completed = false, createdAt = new Date().toISOString()) {
        if (!text || text.trim() === '') {
            throw new ValueError("El texto de la tarea no puede estar vacío.");
        }
        this.id = id;
        this.text = text.trim();
        this.completed = completed;
        this.createdAt = createdAt;
    }

    toggle() {
        this.completed = !this.completed;
    }
}

class ValueError extends Error {
    constructor(message) {
        super(message);
        this.name = "ValueError";
    }
}