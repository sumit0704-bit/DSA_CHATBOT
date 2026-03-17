const API_KEY = CONFIG.API_KEY;
const MODEL = "gemini-3-flash-preview"; // More stable public ID

const askBtn = document.getElementById('askBtn');
const userInput = document.getElementById('userInput');
const aiResponse = document.getElementById('aiResponse');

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
    } catch (error) {
        aiResponse.innerText = "Error: " + error.message;
    }
}

askBtn.addEventListener('click', callGemini);