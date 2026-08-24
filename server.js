import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

const questions = [
    { id: 1, q: "Что означает аббревиатура HTML?", options: ["Hyper Text Markup Language", "Home Tool Markup Language", "Hyperlinks and Text Markup Language"], ans: 0 },
    { id: 2, q: "Какой тег используется для подключения файла стилей CSS?", options: ["<script>", "<link>", "<style>"], ans: 1 },
    { id: 3, q: "Какое ключевое слово НЕ используется для объявления переменных в JavaScript?", options: ["let", "var", "def"], ans: 2 },
    { id: 4, q: "Какой тег заголовка является самым крупным в HTML?", options: ["<h6>", "<head>", "<h1>"], ans: 2 },
    { id: 5, q: "Какое свойство CSS отвечает за цвет текста?", options: ["font-color", "color", "text-color"], ans: 1 },
    { id: 6, q: "Какой оператор выполняет строгое сравнение по значению и типу?", options: ["==", "===", "="], ans: 1 },
    { id: 7, q: "Что такое DOM в веб-разработке?", options: ["Document Object Model", "Data Object Model", "Document Oriented Model"], ans: 0 },
    { id: 8, q: "Каким селектором в CSS можно выбрать абсолютно все элементы?", options: ["#", ".", "*"], ans: 2 },
    { id: 9, q: "Как правильно объявить массив в JavaScript?", options: ["{}", "[]", "()"], ans: 1 },
    { id: 10, q: "Какой тег создает нумерованный список в HTML?", options: ["<ul>", "<list>", "<ol>"], ans: 2 }
];

app.get('/api/questions', (req, res) => {
    const safeQuestions = questions.map(({ ans, ...rest }) => rest);
    res.json(safeQuestions);
});

app.post('/api/check-answer', (req, res) => {
    const { questionId, selectedIndex } = req.body;
    const question = questions.find(q => q.id === questionId);

    if (!question) {
        return res.status(404).json({ error: "Вопрос не найден" });
    }

    res.json({ correct: question.ans === selectedIndex });
});

app.listen(PORT, () => console.log(`🚀 Сервер запущен: http://localhost:${PORT}`));