// ==========================================
// UI INTERACTIONS & ANIMATIONS
// ==========================================

const agentPanel = document.getElementById('agentPanel');
const toggleBtn = document.getElementById('toggleBtn');
const toggleIcon = document.getElementById('toggleIcon');
const glow = document.querySelector('.cursor-glow');

// Toggle Right Panel
toggleBtn.addEventListener('click', () => {
  agentPanel.classList.toggle('collapsed');
  if (agentPanel.classList.contains('collapsed')) {
    toggleIcon.classList.remove('fa-chevron-right');
    toggleIcon.classList.add('fa-chevron-left');
  } else {
    toggleIcon.classList.remove('fa-chevron-left');
    toggleIcon.classList.add('fa-chevron-right');
  }
});

// Cursor Glow Tracking
document.addEventListener('mousemove', (e) => {
  glow.style.left = e.clientX + 'px';
  glow.style.top = e.clientY + 'px';
});

// ==========================================
// BACKEND API CONNECTIONS
// ==========================================

// --- 1. Main Chat Area ---
const sendBtn = document.querySelector(".send-btn");
const textarea = document.querySelector("textarea");
const chatArea = document.querySelector(".chat-area");
const promptBox = document.querySelector(".prompt-box");

sendBtn.addEventListener("click", async () => {
  const message = textarea.value.trim();
  if (!message) return;

  // Show loading
  appendMessage("You", message);
  appendMessage("Agent is Thinking...");
  textarea.value = "";

  try {
    const response = await fetch("https://agentic-app-4.onrender.com/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message: message })
    });
    const data = await response.json();
    replaceLastAIMessage(data.response);
  } catch (error) {
    replaceLastAIMessage("Error: Failed to connect to backend server.");
  }
});

function appendMessage(sender, text) {
  const div = document.createElement("div");
  div.className = "chat-message";
  // Styling the chat bubbles to match the UI
  div.style.background = sender === "You" ? "#fff" : "#f0f4f8";
  div.style.padding = "15px 20px";
  div.style.borderRadius = "20px";
  div.style.marginBottom = "15px";
  div.style.width = "100%";
  div.style.maxWidth = "800px";
  div.style.border = "2px solid #000";
  
  div.innerHTML = `<strong style="color:#3a7bd5;">${sender}:</strong> <p style="margin-top:8px; color:#222;">${text}</p>`;
  
  // Insert the message right above the prompt box
  chatArea.insertBefore(div, promptBox);
}

function replaceLastAIMessage(text) {
  const messages = document.querySelectorAll(".chat-message");
  if (messages.length > 0) {
    const last = messages[messages.length - 1];
    last.innerHTML = `<strong>Agent:</strong>
<div class="markdown-output">${marked.parse(text)}</div>`;
  }
}

// --- 2. Advanced Debug Agent (Text) ---
// --- 2. Advanced Debug Agent (Text) ---
const agentSendBtn = document.querySelector(".send-agent-btn");
//const agentInput = document.querySelector(".agent-input-box input");
const agentInput = document.getElementById("agentTextInput");
const debugPanelBody = document.querySelector(".panel-body"); // Grabs the chat area for the agent

// Helper function to add messages to the debug panel
function appendDebugMessage(sender, text) {
  const div = document.createElement("div");
  div.className = "agent-message";
  div.style.marginTop = "15px";

  if (sender === "You") {
    div.innerHTML = `<strong style="color:#222;">You:</strong> <p style="margin-top:5px; color:#555;">${text}</p>`;
  } else {
    // Uses marked.parse to render Markdown beautifully!
    div.innerHTML = `<strong style="color:#2ecc71;">Agent:</strong> <div class="markdown-output" style="margin-top:5px; color:#555;">${marked.parse(text)}</div>`;
  }

  debugPanelBody.appendChild(div);
  debugPanelBody.scrollTop = debugPanelBody.scrollHeight; // Auto-scroll to bottom
}

function replaceLastDebugMessage(text) {
  const messages = debugPanelBody.querySelectorAll(".agent-message");
  if (messages.length > 0) {
    const last = messages[messages.length - 1];
    last.innerHTML = `<strong style="color:#2ecc71;">Agent:</strong> <div class="markdown-output" style="margin-top:5px; color:#555;">${marked.parse(text)}</div>`;
    debugPanelBody.scrollTop = debugPanelBody.scrollHeight;
  }
}

agentSendBtn.addEventListener("click", async () => {
  const message = agentInput.value.trim();
  if (!message) return;

  agentInput.value = "";
  
  // Show user message and loading state in the panel
  appendDebugMessage("You", message);
  appendDebugMessage("Agent", "Analyzing error...");

  try {
    const response = await fetch("https://agentic-app-4.onrender.com/advanced-debug", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message: message })
    });
    const data = await response.json();
    
    // Replace "Analyzing error..." with the actual Markdown response
    replaceLastDebugMessage(data.response); 
    
  } catch (error) {
    replaceLastDebugMessage("Failed to connect to backend server.");
  }
});
// --- 3. Advanced Debug Agent (Image Upload) ---
// --- 3. Advanced Debug Agent (Image Upload) ---
const imageUpload = document.getElementById("imageUpload");

imageUpload.addEventListener("change", async () => {
  const file = imageUpload.files[0];
  if (!file) return;

  // IMPORTANT FIX: Clear the input so you can upload the same file again later!
  imageUpload.value = ""; 

  // 1. Show what you uploaded in the chat panel
  appendDebugMessage("You", `Uploaded screenshot: **${file.name}**`);
  
  // 2. Show a loading message while the backend thinks
  appendDebugMessage("Agent", "Analyzing screenshot visually...");

  const formData = new FormData();
  formData.append("file", file);

  try {
    const response = await fetch("https://agentic-app-4.onrender.com/advanced-debug-upload", {
      method: "POST",
      body: formData
    });
    
    const data = await response.json();
    
    // 3. Replace the loading text with the AI's actual answer!
    replaceLastDebugMessage(data.response);
    
  } catch (error) {
    // 4. Show errors inside the panel
    replaceLastDebugMessage("Image upload failed to connect to backend.");
  }
});



function appendMessage(sender, text) {
  const div = document.createElement("div");
  div.className = "chat-message";
  div.style.background = sender === "You" ? "#fff" : "#f0f4f8";
  div.style.padding = "15px 20px";
  div.style.borderRadius = "20px";
  div.style.marginBottom = "15px";
  div.style.width = "100%";
  div.style.maxWidth = "800px";
  div.style.border = "2px solid #000";
  
  div.innerHTML = `<strong style="color:#3a7bd5;">${sender}:</strong> <p style="margin-top:8px; color:#222;">${text}</p>`;
  
  chatArea.insertBefore(div, promptBox);

  // Auto-scroll to the bottom of the chat
  chatArea.scrollTop = chatArea.scrollHeight;
}

function replaceLastAIMessage(text) {
  const messages = document.querySelectorAll(".chat-message");
  if (messages.length > 0) {
    const last = messages[messages.length - 1];
    
    last.innerHTML = `<strong style="color:#3a7bd5;">Agent:</strong> 
                      <div class="markdown-output" style="margin-top:8px; color:#222;">
                        ${marked.parse(text)}
                      </div>`;
                      
    // Auto-scroll to the bottom after the AI finishes typing
    chatArea.scrollTop = chatArea.scrollHeight;
  }
}
agentInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    agentSendBtn.click();
  }
});