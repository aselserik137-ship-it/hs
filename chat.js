async function send(){
  const input = document.getElementById("text");
  const chat = document.getElementById("chat");
  const text = input.value.trim();
  if(!text) return;

  chat.innerHTML += `<div class="msg user">Сіз: ${text}</div>`;
  input.value = "";

  const res = await fetch("ai.php",{
    method:"POST",
    headers:{ "Content-Type":"application/json" },
    body: JSON.stringify({ message:text })
  });

  const data = await res.json();
  chat.innerHTML += `<div class="msg bot">AI: ${data.reply}</div>`;
  chat.scrollTop = chat.scrollHeight;
}