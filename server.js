const express = require('express');
const fetch = require('node-fetch');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

const PORT = 3000;
const OPENAI_KEY = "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";

app.post('/generate', async (req, res) => {
    const { prompt } = req.body;

    try {
        const response = await fetch("https://api.openai.com/v1/images/generations", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${OPENAI_KEY}`
            },
            body: JSON.stringify({
                prompt: prompt,
                n: 1,
                size: "1024x1024"
            })
        });

        const data = await response.json();
        res.json(data);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "Ошибка генерации" });
    }
});

app.listen(PORT, () => {
    console.log(`Сервер запущен на http://localhost:${PORT}`);
});
