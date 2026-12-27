const studios = [
  { name: "Drawing Studio", emoji: "✏️", description: "Draw anything you imagine!" },
  { name: "Painting Studio", emoji: "🎨", description: "Create beautiful paintings." },
  { name: "Character Creator", emoji: "🧸", description: "Invent your own characters." },
  { name: "Art Gallery", emoji: "🖼️", description: "Show everyone your artwork." },
  { name: "Craft Studio", emoji: "✂️", description: "Make creative digital crafts." },
  { name: "Pattern Maker", emoji: "🌼", description: "Design wonderful patterns." }
];

const container = document.getElementById("studios");

studios.forEach(studio => {
  const card = document.createElement("div");
  card.className = "studio-card";

  card.innerHTML = `
    <div style="font-size:45px">${studio.emoji}</div>
    <h3>${studio.name}</h3>
    <p>${studio.description}</p>
    <button onclick="alert('Welcome to the ${studio.name}! More tools coming soon!')">
      Enter Studio ✨
    </button>
  `;

  container.appendChild(card);
});
