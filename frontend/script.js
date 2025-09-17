
function playSong(filename) {
  const player = document.getElementById("player");
  player.src = "songs/" + filename;
  player.play();
}

let ws;

function connectChat() {
  ws = new WebSocket("ws://localhost:8080/ws/chat");

  ws.onopen = () => {
    console.log("✅ Connected to chat server");
    addMessage("📡 Connected to chat server");
  };

  ws.onmessage = (event) => {
    addMessage(event.data);
  };

  ws.onclose = () => {
    console.log("❌ Disconnected from chat server");
    addMessage("❌ Disconnected from chat server");
  };
}

function sendMessage() {
  const input = document.getElementById("chatInput");
  const text = input.value.trim();
  if (text !== "") {
    ws.send(text);
    addMessage("You: " + text, true);
    input.value = "";
  }
}


function addMessage(text, isOwn = false) {
  const messagesDiv = document.getElementById("messages");
  const msg = document.createElement("div");
  msg.textContent = text;
  msg.className = isOwn ? "own-message" : "server-message";
  messagesDiv.appendChild(msg);
  messagesDiv.scrollTop = messagesDiv.scrollHeight;
}

window.onload = () => {
  connectChat();
};
