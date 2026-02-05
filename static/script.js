document.addEventListener('DOMContentLoaded', () => {
    const toggleBtn = document.getElementById('chat-toggle-btn');
    const closeBtn = document.getElementById('chat-close-btn');
    const chatWindow = document.getElementById('chat-window');
    const inputField = document.getElementById('chat-input');
    const sendBtn = document.getElementById('chat-send-btn');
    const messagesContainer = document.getElementById('chat-messages');

    let isCollectingInfo = true; // State: Are we asking for the name?
    let userName = "";

    // Toggle Visibility
    const toggleChat = () => chatWindow.classList.toggle('hidden');
    toggleBtn.addEventListener('click', toggleChat);
    closeBtn.addEventListener('click', toggleChat);

    // Send Message Logic
    const sendMessage = async () => {
        const text = inputField.value.trim();
        if (!text) return;

        // 1. Add User Message
        appendMessage(text, 'user');
        inputField.value = '';

        // 2. Handle "Info Collection" State locally
        if (isCollectingInfo) {
            userName = text;
            isCollectingInfo = false;
            setTimeout(() => {
                appendMessage(`Nice to meet you, ${userName}! How can I help?`, 'bot');
                showOptions(["Pricing", "Hours", "Support"]);
            }, 600);
            return;
        }

        // 3. Handle Normal API Query
        addTypingIndicator();
        
        try {
            const response = await fetch('http://127.0.0.1:5000/chat', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ message: text })
            });
            const data = await response.json();
            
            removeTypingIndicator();
            appendMessage(data.response, 'bot');
            
            if (data.options) {
                showOptions(data.options);
            }

        } catch (error) {
            removeTypingIndicator();
            appendMessage("Sorry, I'm having trouble connecting to the server.", 'bot');
        }
    };

    // Helper: Append Message
    function appendMessage(text, sender) {
        const div = document.createElement('div');
        div.classList.add('message', `${sender}-message`);
        div.textContent = text;
        messagesContainer.appendChild(div);
        scrollToBottom();
    }

    // Helper: Show Options (Buttons)
    function showOptions(options) {
        const div = document.createElement('div');
        div.classList.add('options-container');
        
        options.forEach(opt => {
            const btn = document.createElement('button');
            btn.classList.add('option-btn');
            btn.textContent = opt;
            btn.onclick = () => {
                inputField.value = opt;
                sendMessage();
            };
            div.appendChild(btn);
        });

        messagesContainer.appendChild(div);
        scrollToBottom();
    }

    // Helper: Scroll
    function scrollToBottom() {
        messagesContainer.scrollTop = messagesContainer.scrollHeight;
    }

    // Helper: Typing Indicator
    function addTypingIndicator() {
        const div = document.createElement('div');
        div.id = "typing-indicator";
        div.classList.add('message', 'bot-message');
        div.textContent = "...";
        messagesContainer.appendChild(div);
        scrollToBottom();
    }

    function removeTypingIndicator() {
        const indicator = document.getElementById('typing-indicator');
        if (indicator) indicator.remove();
    }

    // Event Listeners
    sendBtn.addEventListener('click', sendMessage);
    inputField.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') sendMessage();
    });
});