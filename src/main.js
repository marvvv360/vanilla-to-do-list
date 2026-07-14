import './style.css';
import { LocalStorageService } from './services/StorageService';
import { TaskManager } from './services/TaskManager';
import { TodoUI } from './ui/TodoUI';

// 1. Instanciamos la infraestructura (Detalle de almacenamiento)
const storage = new LocalStorageService();

// 2. Inyectamos la infraestructura al core del negocio (DIP)
const manager = new TaskManager(storage);

// 3. Inicializamos la interfaz pasándole el gestor de negocio
window.onload = () => {
    const app = new TodoUI(manager);
    app.init();
};