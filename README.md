# 🤖 ARIA — Decision Tree Chatbot

A fully interactive chatbot built with **pure vanilla JavaScript** — no frameworks, no AI APIs, no backend. The entire conversation logic lives inside a single `tree.json` file.

## ✨ Features

- 🌲 **JSON Decision Tree** — all conversation flows are defined in `tree.json`, no code changes needed to add new topics
- ⌨️ **Typewriter effect** — bot responses type out character by character
- 💬 **Typing indicator** — animated dots while "thinking"
- 🔄 **Full restart** — one click to reset the conversation
- 🌙 **Terminal aesthetic** — dark mode with scanlines and glowing green UI
- 📱 **Responsive** — works on mobile and desktop
- ⚡ **Zero dependencies** — pure HTML, CSS, and JavaScript

## 📁 Project Structure

```
chatbot-decision-tree/
├── index.html     # Main page structure
├── style.css      # Terminal-style dark theme
├── bot.js         # Decision tree engine + typewriter logic
└── tree.json      # All conversation flows (edit this to customize!)
```

## 🚀 How to Run

### Option 1 — VS Code Live Server (recommended)
1. Open the folder in VS Code
2. Install the **Live Server** extension
3. Right-click `index.html` → **Open with Live Server**

### Option 2 — Python local server
```bash
cd chatbot-decision-tree
python -m http.server 8080
# Open http://localhost:8080
```

### Option 3 — GitHub Pages
1. Push to a GitHub repository
2. Go to **Settings → Pages → Deploy from branch → main**
3. Done! Live at `https://yourusername.github.io/chatbot-decision-tree`

> ⚠️ **Note:** Opening `index.html` directly (file://) won't work because `tree.json` is loaded via `fetch()`. Always use a local server.

## 🛠️ How to Customize

Adding new conversation flows is as easy as editing `tree.json`. Each node has this structure:

```json
"node_id": {
  "message": "What the bot says",
  "steps": ["Optional step 1", "Step 2"],   // Renders as a list
  "followup": "Optional follow-up line",
  "options": [
    { "label": "Button text", "next": "another_node_id" }
  ]
}
```

### Rules:
- Every `next` value must match an existing node key in `tree.json`
- The chatbot starts from the `"start"` node — always keep it
- Options array = the clickable buttons shown to the user
- `steps` and `followup` are optional

## 💡 How the Decision Tree Works

```
start
├── tech
│   ├── bug → bug_fixed / bug_stuck → rubber_duck
│   ├── website → website_one / website_all
│   └── laptop → laptop_windows / laptop_mac / laptop_linux
├── career
│   ├── career_student → career_projects
│   ├── career_internship
│   └── career_resume
├── funfacts
│   ├── fact_history
│   ├── fact_numbers
│   └── fact_ai
└── joke1 → joke2 → joke3
```

## 🧠 Concepts Demonstrated

- **Data-driven architecture** — separating logic (JS) from content (JSON)
- **Asynchronous JS** — `async/await`, Promises, `fetch()`
- **DOM manipulation** — creating elements, event listeners, scroll control
- **Typewriter algorithm** — `setInterval` with character-by-character rendering
- **State machine pattern** — each node is a state, options are transitions

## 🔧 Tech Stack

| Tech | Usage |
|------|-------|
| HTML5 | Structure |
| CSS3 | Terminal theme, animations, keyframes |
| Vanilla JS (ES6+) | Decision tree engine, async logic |
| JSON | Conversation data |
| Google Fonts | Share Tech Mono + Exo 2 |

## 📈 Ideas to Extend

- [ ] Add a text input for free-form keyword matching
- [ ] Save conversation history to `localStorage`
- [ ] Add sound effects (typewriter clicks)
- [ ] Export conversation as text file
- [ ] Add more conversation trees (cooking, fitness, travel)
- [ ] Animate the background grid

## 👤 Author

**Harvi Sharma** — B.Tech CSE Student  
[GitHub](https://github.com/yourusername) · [LinkedIn](https://linkedin.com/in/yourusername)

---

*Built with ❤️ and zero APIs.*
