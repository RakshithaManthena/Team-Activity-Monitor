const messagesEl = document.getElementById('messages');
const askBtn = document.getElementById('askBtn');
const qInput = document.getElementById('q');
const nameFilter = document.getElementById('nameFilter');
const setKeyBtn = document.getElementById('setKeyBtn');
const clearKeyBtn = document.getElementById('clearKeyBtn');

// Add message with avatar + typing support
function addMessage(text, who = "bot", isTyping = false) {
  const wrapper = document.createElement("div");
  wrapper.className = "msg " + (who === "user" ? "user" : "bot");

  const avatar = document.createElement("img");
  avatar.className = "avatar";
  avatar.src = who === "user"
    ? "https://cdn-icons-png.flaticon.com/512/4140/4140048.png"
    : "https://cdn-icons-png.flaticon.com/512/4712/4712100.png";

  const bubble = document.createElement("div");
  bubble.className = isTyping ? "typing" : "bubble " + who;
  bubble.innerText = text;

  wrapper.appendChild(avatar);
  wrapper.appendChild(bubble);
  messagesEl.appendChild(wrapper);

  messagesEl.scrollTop = messagesEl.scrollHeight;

  return wrapper; // return wrapper to remove later
}

// Use localStorage to persist the key
function getFrontendKey() {
  return localStorage.getItem("frontend_key");
}

setKeyBtn.addEventListener("click", () => {
  const k = prompt("Enter frontend API key:");
  if (k) {
    localStorage.setItem("frontend_key", k);
    alert("Key stored permanently.");
  }
});

clearKeyBtn.addEventListener("click", () => {
  localStorage.removeItem("frontend_key");
  alert("Key cleared.");
});

// MAIN ASK LOGIC
askBtn.addEventListener("click", async () => {
  const q = qInput.value.trim();
  const name = nameFilter.value.trim();

  if (!q) return alert("Please enter a question.");

  let query = q;
  if (name) query = `${q} about ${name}`;

  // Add user message
  addMessage(q, "user");

  // Add typing bubble for bot
  const typingWrapper = addMessage("Bot is typing...", "bot", true);

  try {
    const key = getFrontendKey();
    const res = await fetch("/ask", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": key || ""
      },
      body: JSON.stringify({ query })
    });

    const data = await res.json();

    // Remove typing bubble
    typingWrapper.remove();

    // Add response
    if (data && data.reply) addMessage(data.reply, "bot");
    else addMessage("No reply from server.", "bot");
  } catch (e) {
    typingWrapper.remove();
    addMessage("Error: " + (e.message || e), "bot");
  }
});
