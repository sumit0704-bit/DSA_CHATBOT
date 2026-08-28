**Code Mentor AI**

A lightweight, browser-based coding instructor powered by the Gemini API. Ask any DSA/coding question and get instant explanations, 
with a searchable, deletable history of past questions.

**Features**
💬 Ask any coding/DSA question and get an AI-generated answer
🕒 Automatic history of all past questions and answers
🗑️ Delete individual history entries
💾 History persists across sessions via localStorage
🎨 Clean, dark-themed dashboard UI

**Tech Stack**
HTML5, CSS3 (vanilla, no frameworks)
JavaScript (ES Modules)
Google Gemini API for AI responses
Font Awesome for icons

**Project Structure**
code-mentor-ai/
├── index.html      # Main dashboard UI
├── style.css       # Styling
├── script.js       # App logic + Gemini API calls
├── config.js        # API key config (not committed)
└── README.md

**Getting Started**
1. Clone the repo
bash
git clone https://github.com/<your-username>/code-mentor-ai.git
cd code-mentor-ai

2. Add your API key
Create a config.js file in the project root:
javascript
const CONFIG = {
    API_KEY: "YOUR_GEMINI_API_KEY"
};
Get a free API key from Google AI Studio.

3. Run it
Since script.js uses ES Modules, open the project through a local server rather than directly opening index.html:
bash

# or using Node
npx serve

Then visit http://localhost:8000.

**Usage**
Type a coding question into the input box.
Click Ask Coding Instructor.
View the AI's response below.
Switch to the History tab to see all past questions, or delete any entry with the trash icon.
