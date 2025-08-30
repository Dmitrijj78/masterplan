// public/js/main.js
document.addEventListener('DOMContentLoaded', function() {
    // Убедитесь, что API BASE URL является относительным
    const API_BASE_URL = '/api/time';

    // Пример функции для загрузки задач
    async function loadTasks() {
        try {
            const response = await fetch(`${API_BASE_URL}/tasks`);
            if (response.ok) {
                const tasks = await response.json();
                console.log(tasks);
                // Здесь вы можете отобразить задачи на странице
            } else {
                console.error('Ошибка при загрузке задач');
            }
        } catch (error) {
            console.error('Ошибка:', error);
        }
    }

    // Вызов функции при загрузке страницы
    loadTasks();

    // Пример функции для сохранения задачи
    async function saveTask() {
        const task = {
            name: document.querySelector("#taskName").value,
            deadline: document.querySelector("#taskDeadline").value,
            status: "в работе"
        };

        try {
            const response = await fetch(`${API_BASE_URL}`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(task)
            });
            if (response.ok) {
                alert("Задача сохранена!");
                loadTasks(); // обновить список
            } else {
                alert("Ошибка при сохранении задачи");
            }
        } catch (error) {
            console.error("Ошибка:", error);
        }
    }

    // Добавьте обработчики событий для кнопок
    document.getElementById('saveTaskBtn')?.addEventListener('click', saveTask);
});