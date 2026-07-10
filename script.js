// Wait for the HTML elements to load before running the script
document.addEventListener("DOMContentLoaded", () => {
    const chatBox = document.getElementById('chat-box');
    const userInput = document.getElementById('user-input');
    const sendTrigger = document.getElementById('send-trigger');

    // Simple pool of automated smart educational answers
    const smartResponses = [
        "That's an excellent question! In simple terms, it works by breaking down large components into structured building blocks. Would you like a step-by-step example?",
        "To understand that completely, it helps to review the core formulas involved. Let me know if you want me to write down the mathematical model!",
        "Great topic! Historically speaking, this discovery shifted how scientists analyzed patterns across natural systems.",
        "I can definitely help with that framework. A good best practice when writing code is keeping your variables scoped cleanly to keep things optimized."
    ];

    // Function to handle sending and processing messages
    function handleMessageDispatch() {
        const currentText = userInput.value.trim();
        if (currentText === "") return;

        // 1. Render user message bubble
        const userBubble = document.createElement('div');
        userBubble.className = "msg user";
        userBubble.innerText = currentText;
        chatBox.appendChild(userBubble);
        
        userInput.value = ""; // Clear out the input text field
        scrollToBottom();

        // 2. Simulate AI thinking processing delay (800 milliseconds)
        setTimeout(() => {
            const aiBubble = document.createElement('div');
            aiBubble.className = "msg ai";
            
            // Pick a random helpful insight from our pool
            const randomChoice = smartResponses[Math.floor(Math.random() * smartResponses.length)];
            aiBubble.innerText = randomChoice;
            
            chatBox.appendChild(aiBubble);
            scrollToBottom();
        }, 800);
    }

    // Smooth scroll the chat box to the newest message
    function scrollToBottom() {
        chatBox.scrollTop = chatBox.scrollHeight;
    }

    // Trigger message on mouse click
    if (sendTrigger) {
        sendTrigger.addEventListener('click', handleMessageDispatch);
    }

    // Trigger message on keyboard "Enter" key press
    if (userInput) {
        userInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                handleMessageDispatch();
            }
        });
    }
});