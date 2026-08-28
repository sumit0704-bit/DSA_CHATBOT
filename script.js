const API_KEY = CONFIG.API_KEY;
const MODEL = "gemini-3-flash-preview"; // More stable public ID

const askBtn = document.getElementById('askBtn');
const userInput = document.getElementById('userInput');
const aiResponse = document.getElementById('aiResponse');
const historyList = document.getElementById('historyList');
const dashboardView = document.getElementById('dashboardView');
const historyView = document.getElementById('historyView');
const navItems = document.querySelectorAll('.nav-item');

const HISTORY_KEY = 'codeMentorHistory';

function getHistory() {
    return JSON.parse(localStorage.getItem(HISTORY_KEY) || '[]');
}

function saveHistory(history) {
    localStorage.setItem(HISTORY_KEY, JSON.stringify(history));
}

function addToHistory(question, answer) {
    const history = getHistory();
    history.unshift({
        id: Date.now(),
        question,
        answer,
        time: new Date().toLocaleString()
    });
    saveHistory(history);
    renderHistory();
}

function deleteHistoryItem(id) {
    const history = getHistory().filter(item => item.id !== id);
    saveHistory(history);
    renderHistory();
}

function escapeHtml(str) {
    const div = document.createElement('div');
    div.textContent = str;
    return div.innerHTML;
}

function renderHistory() {
    const history = getHistory();
    if (!history.length) {
        historyList.innerHTML = '<p style="color:#475569;">No history yet.</p>';
        return;
    }
    historyList.innerHTML = history.map(item => `
        <div class="history-item">
            <div class="history-item-header">
                <span class="history-time">${item.time}</span>
                <button class="delete-btn" data-id="${item.id}"><i class="fas fa-trash"></i></button>
            </div>
            <p class="history-question"><strong>Q:</strong> ${escapeHtml(item.question)}</p>
            <p class="history-answer"><strong>A:</strong> ${escapeHtml(item.answer)}</p>
        </div>
    `).join('');

    historyList.querySelectorAll('.delete-btn').forEach(btn => {
        btn.addEventListener('click', () => deleteHistoryItem(Number(btn.dataset.id)));
    });
}

navItems.forEach(item => {
    item.addEventListener('click', () => {
        navItems.forEach(i => i.classList.remove('active'));
        item.classList.add('active');
        const view = item.dataset.view;
        if (view === 'history') {
            dashboardView.style.display = 'none';
            historyView.style.display = 'block';
            renderHistory();
        } else {
            dashboardView.style.display = 'block';
            historyView.style.display = 'none';
        }
    });
});

async function callGemini() {
    const text = userInput.value;
    if (!text) return;

    aiResponse.innerHTML = "<em>Instructor is thinking...</em>";

    // This is the JavaScript equivalent of a 'curl' command
    const url = `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent?key=${API_KEY}`;

    const payload = {
        contents: [{
            parts: [{ text: text }]
        }],
        systemInstruction: {
            parts: [{ text: "You are a DSA instructor. Reply only to DSA questions. Be rude if unrelated." }]
        }
    };

    try {
        const response = await fetch(url, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
        });

        const data = await response.json();
        const botText = data.candidates[0].content.parts[0].text;

        aiResponse.innerText = botText;
        addToHistory(text, botText);
    } catch (error) {
        aiResponse.innerText = "Error: " + error.message;
    }
}

askBtn.addEventListener('click', callGemini);
renderHistory();