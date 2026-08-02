const arr = [
  "Just one small positive thought in the morning can change your whole day. — Dalai Lama",
  "Do what you can, with what you have, where you are. — Theodore Roosevelt",
  "It is never too late to be what you might have been.” — George Eliot",
  "Opportunities don't happen, you create them.” — Chris Grosser",
  "Start each day with a positive thought and a grateful heart.",
];
const quote = document.getElementById("quote");
const button = document.querySelector("button");

button.addEventListener("click", () => {
  const randomIndex = Math.floor(Math.random() * 5);
  quote.textContent = arr[randomIndex];
});
