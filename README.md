🤖 Embeddable Chatbot Widget
A fully functional, aesthetically polished chatbot widget designed to be embedded into any website. This project focuses on a premium UI/UX experience, featuring glassmorphism design, smooth animations, and a lightweight frontend architecture.

# 🤖 Embeddable Chatbot Widget

A fully functional, aesthetically polished chatbot widget..

<div align="center">
  <img src="static/image.png" alt="Project Screenshot" width="700" style="border-radius: 20px; box-shadow: 0 10px 30px rgba(0,0,0,0.5);">
</div>

✨ Features: 
Zero-Dependency Frontend: Built with Vanilla JavaScript to ensure the widget is lightweight and compatible with any host website without framework conflicts (No React/Vue bloat).

Modern UI/UX:

Glassmorphism: Premium frosted-glass effects using backdrop-filter.

Animated Background: Engaging, moving gradient background.

Smooth Transitions: Fluid opening/closing animations and message rendering.

Smart Interaction:

Typing Indicators: Simulates "thinking" time for a natural feel.

State Management: Handles user onboarding (name collection) completely on the client-side for instant feedback.

Quick Replies: Pre-defined buttons (Pricing, Returns, Support) to reduce user cognitive load.

Flask Backend: A lightweight Python API that handles intent classification and serves the widget.

🛠️ Tech Stack
Frontend: HTML5, CSS3 (Variables + Flexbox), Vanilla JavaScript (ES6+).

Backend: Python 3, Flask.

Utilities: flask-cors (For cross-origin resource sharing).

🚀 Installation & Setup
1. Prerequisites
Ensure you have Python installed on your machine.

2. Clone/Download
Download the project files and navigate to the project directory.

3. Install Dependencies
Run the following command to install the required Python libraries:

```bash
pip install flask flask-cors
```

4. Run the Application
Start the Flask server:

```bash
python app.py
```
5. Access the Widget
Open your web browser and navigate to: 
```
http://127.0.0.1:5000/
```

📂 Project Structure
```markdown
```plaintext
/chatbot-widget
    ├── app.py           # Flask entry point & Logic (API + Static Serving)
    ├── index.html       # The "Host" landing page demonstration
    └── static           # Static assets (Strict separation of concerns)
        ├── style.css    # All styling, animations, and responsive rules
        └── script.js    # Frontend logic, state machine, and DOM manipulation
```

```

🧠 Design Decisions (Why I built it this way)
1. Vanilla JavaScript over Frameworks: For a "Widget" that needs to live on someone else's website, footprint matters. Using React or Angular would require the host site to download a heavy bundle. Vanilla JS ensures the widget is <15kb and loads instantly.

2. CSS Variables (:root): I defined all colors and spacing variables at the top of the CSS file. This makes the widget "White-label ready," allowing any client to easily change the color scheme to match their brand branding by editing just 3 lines of code.

3. State Management: The "Name Collection" flow is handled 100% in the browser. This prevents unnecessary API calls for simple interactions, reducing server load and making the interface feel snappier.

🔮 Future Improvements
If this were a production app, I would add:

Shadow DOM: To completely isolate the widget's CSS from the host website's styles.

Websockets: For real-time, bi-directional communication instead of HTTP polling.

LLM Integration: Connect the backend to the OpenAI API for dynamic answers instead of hardcoded responses.