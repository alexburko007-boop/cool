const button = document.getElementById('generateBtn');
const promptInput = document.getElementById('prompt');
const imageContainer = document.getElementById('imageContainer');

button.addEventListener('click', async () => {
    const prompt = promptInput.value.trim();
    if (!prompt) {
        alert('Введите промпт!');
        return;
    }

    imageContainer.innerHTML = 'Генерируем... ⏳';

    try {
        // Запрос на локальный сервер
        const response = await fetch('http://localhost:3000/generate', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ prompt })
        });

        const data = await response.json();

        if (data.error) {
            imageContainer.innerHTML = 'Ошибка: ' + data.error;
            return;
        }

        const imageUrl = data.data[0].url;
        imageContainer.innerHTML = `<img src="${imageUrl}" alt="Generated Image">`;

    } catch (error) {
        console.error(error);
        imageContainer.innerHTML = 'Ошибка при генерации 😢';
    }
});
