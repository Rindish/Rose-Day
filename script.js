const messages = [
  "This rose is not asking for anything 🌹",
  "It carries respect, care, and patience 💗",
  "I know healing takes time… and that’s okay ✨",
  "I just wanted you to smile today 😊",
  "Happy Rose Day, Maya 🌹❤️"
];

let index = 0;
const textEl = document.getElementById("message");

function typeMessage(message) {
  textEl.innerHTML = "";
  let i = 0;

  function typing() {
    if (i < message.length) {
      textEl.innerHTML += message.charAt(i);
      i++;
      setTimeout(typing, 45);
    }
  }
  typing();
}

function nextMessage() {
  if (index < messages.length) {
    typeMessage(messages[index]);
    index++;
  }
}

// first message
typeMessage(messages[0]);
index = 1;
