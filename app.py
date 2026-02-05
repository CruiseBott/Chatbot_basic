from flask import Flask, request, jsonify,send_from_directory
from flask_cors import CORS
import time

# Set the static_folder to the current directory so it can find index.html
app = Flask(__name__) 
CORS(app)

# Hardcoded responses acting as a "Knowledge Base"
responses = {
    "pricing": "Our basic plan starts at $10/month. The Pro plan is $25/month.",
    "hours": "We are open Monday to Friday, 9 AM to 5 PM EST.",
    "support": "You can reach support at support@example.com.",
    "default": "I'm not sure about that. Try asking about 'pricing', 'hours', or 'support'."
}

@app.route('/chat', methods=['POST'])
def chat():
    data = request.json
    user_message = data.get('message', '').lower()
    
    # Simulate thinking
    time.sleep(0.5)

    # --- Expanded Logic Tree ---
    
    # Greeting
    if any(x in user_message for x in ["hello", "hi", "hey"]):
        return jsonify({
            "response": "Hello! 👋 Welcome to Acme Corp. How can I assist you?",
            "options": ["Pricing", "Shipping Info", "Contact Support"]
        })
    
    # Pricing
    elif "pricing" in user_message or "cost" in user_message:
        return jsonify({
            "response": "We have two simple plans:\n\n1. **Starter:** $10/month\n2. **Pro:** $25/month (Includes 24/7 support)",
            "options": ["Sign Up", "Compare Plans", "Main Menu"]
        })
        
    # Shipping
    elif "shipping" in user_message or "delivery" in user_message:
        return jsonify({
            "response": "Standard shipping is free on orders over $50! 🚚 It usually takes 3-5 business days.",
            "options": ["Check Order Status", "Return Policy", "Main Menu"]
        })

    # Returns
    elif "return" in user_message or "refund" in user_message:
        return jsonify({
            "response": "We have a 30-day no-questions-asked return policy. Just keep the original packaging.",
            "options": ["Start a Return", "Contact Support"]
        })

    # Hours/Location
    elif "hours" in user_message or "location" in user_message or "where" in user_message:
        return jsonify({
            "response": "We are fully remote 🌍, but our HQ is in San Francisco. Support is available M-F, 9 AM - 5 PM EST.",
            "options": ["Contact Support", "Main Menu"]
        })
        
    # Support
    elif "support" in user_message or "help" in user_message:
        return jsonify({
            "response": "The fastest way to get help is to email support@acme.com or call 1-800-ACME-HELP.",
            "options": ["Main Menu"]
        })

    # Fallback
    return jsonify({
        "response": "I'm just a bot 🤖, so I didn't quite catch that. Try selecting a topic below:", 
        "options": ["Pricing", "Shipping Info", "Business Hours"]
    })
# 1. NEW: Add a route for the Homepage
@app.route('/')
def home():
    return send_from_directory('.', 'index.html')

if __name__ == '__main__':
    app.run(debug=True, port=5000)