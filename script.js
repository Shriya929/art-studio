const studios = [
  { id: "drawing", name: "Drawing Studio", emoji: "✏️", description: "Draw anything you imagine!" },
  { id: "painting", name: "Painting Studio", emoji: "🎨", description: "Create beautiful paintings!" },
  { id: "character", name: "Character Creator", emoji: "🧸", description: "Design your own characters!" },
  { id: "gallery", name: "Art Gallery", emoji: "🖼️", description: "Display your creations!" },
  { id: "craft", name: "Craft Studio", emoji: "✂️", description: "Make digital crafts!" },
  { id: "pattern", name: "Pattern Maker", emoji: "🌼", description: "Invent your own patterns!" }
];

const container = document.getElementById("studios");

studios.forEach(studio => {
  const card = document.createElement("div");
  card.className = "studio-card";
  card.innerHTML = `
    <div class="emoji">${studio.emoji}</div>
    <h3>${studio.name}</h3>
    <p>${studio.description}</p>
    <button onclick="openStudio('${studio.id}')">Enter Studio ✨</button>
  `;
  container.appendChild(card);
});

function showHome() {
  document.getElementById("home").hidden = false;
  document.getElementById("workspace").hidden = true;
}

function openStudio(id) {
  const studio = studios.find(s => s.id === id);
  document.getElementById("home").hidden = true;
  document.getElementById("workspace").hidden = false;
  document.getElementById("studio-title").textContent =
    studio.emoji + " " + studio.name;

  const area = document.getElementById("studio-content");
  area.innerHTML = "";

  if (id === "drawing" || id === "painting") {
    makeDrawing(area, id);
  } else if (id === "character") {
    makeCharacter(area);
  } else if (id === "gallery") {
    makeGallery(area);
  } else if (id === "craft") {
    makeCraft(area);
  } else if (id === "pattern") {
    makePattern(area);
  }
}

function makeDrawing(area, mode) {
  area.innerHTML = `
    <p>${mode === "drawing" ? "Draw freely!" : "Paint your masterpiece!"}</p>
    <div class="tools">
      <label>Colour <input type="color" id="colour" value="#ed83bd"></label>
      <label>Brush size <input type="range" id="brush" min="1" max="40" value="6"></label>
      <button id="eraser">Eraser</button>
      <button id="clear">Clear</button>
      <button id="save">Save artwork</button>
    </div>
    <canvas id="art" width="750" height="430"></canvas>
  `;

  const canvas = document.getElementById("art");
  const ctx = canvas.getContext("2d");
  ctx.fillStyle = "white";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  let drawing = false;
  let erase = false;

  function position(e) {
    const rect = canvas.getBoundingClientRect();
    return {
      x: (e.clientX - rect.left) * canvas.width / rect.width,
      y: (e.clientY - rect.top) * canvas.height / rect.height
    };
  }

  canvas.addEventListener("pointerdown", e => {
    drawing = true;
    const p = position(e);
    ctx.beginPath();
    ctx.moveTo(p.x, p.y);
    canvas.setPointerCapture(e.pointerId);
  });

  canvas.addEventListener("pointermove", e => {
    if (!drawing) return;
    const p = position(e);
    ctx.lineWidth = document.getElementById("brush").value;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.strokeStyle = erase ? "white" : document.getElementById("colour").value;
    ctx.lineTo(p.x, p.y);
    ctx.stroke();
  });

  canvas.addEventListener("pointerup", () => drawing = false);
  canvas.addEventListener("pointercancel", () => drawing = false);

  document.getElementById("eraser").onclick = () => erase = !erase;
  document.getElementById("clear").onclick = () => {
    ctx.fillStyle = "white";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
  };

  document.getElementById("save").onclick = () => {
    saveArtwork(canvas.toDataURL("image/png"));
  };
}

function getGallery() {
  try {
    return JSON.parse(localStorage.getItem("creativeGallery") || "[]");
  } catch {
    return [];
  }
}

function saveArtwork(image) {
  const gallery = getGallery();
  gallery.push(image);
  localStorage.setItem("creativeGallery", JSON.stringify(gallery));
  alert("Your artwork has been saved! 🌷");
}

function makeGallery(area) {
  const gallery = getGallery();
  area.innerHTML = `
    <h3>My Art Collection 🌸</h3>
    <div class="gallery-grid" id="gallery-items"></div>
    <p id="empty-gallery"></p>
  `;

  const grid = document.getElementById("gallery-items");

  if (gallery.length === 0) {
    document.getElementById("empty-gallery").textContent =
      "Your gallery is waiting for your first creation!";
  }

  gallery.forEach((image, index) => {
    const item = document.createElement("div");
    const img = document.createElement("img");
    img.src = image;
    img.alt = "Saved artwork " + (index + 1);
    const remove = document.createElement("button");
    remove.textContent = "Delete";
    remove.onclick = () => {
      gallery.splice(index, 1);
      localStorage.setItem("creativeGallery", JSON.stringify(gallery));
      makeGallery(area);
    };
    item.append(img, remove);
    grid.appendChild(item);
  });
}

function makeCharacter(area) {
  area.innerHTML = `
    <h3>Create your character!</h3>
    <div class="tools">
      <label>Body <select id="body">
        <option value="#ffd6b5">Peach</option>
        <option value="#f2c6a0">Warm beige</option>
        <option value="#d99b75">Brown</option>
        <option value="#fff0c9">Cream</option>
      </select></label>
      <label>Hair <input type="color" id="hair" value="#593c38"></label>
      <label>Clothes <input type="color" id="clothes" value="#e9a6d0"></label>
      <label>Expression <select id="face">
        <option value="😊">Happy</option>
        <option value="😎">Cool</option>
        <option value="🥰">Loving</option>
        <option value="😴">Sleepy</option>
      </select></label>
    </div>
    <div id="character-preview" style="font-size:90px;padding:20px">👧</div>
    <button id="update-character">Update character ✨</button>
    <button id="save-character">Save character</button>
  `;

  const preview = document.getElementById("character-preview");

  document.getElementById("update-character").onclick = () => {
    const body = document.getElementById("body").value;
    const hair = document.getElementById("hair").value;
    const clothes = document.getElementById("clothes").value;
    const face = document.getElementById("face").value;

    preview.innerHTML = `
      <div style="display:inline-block">
        <div style="color:${hair}">◕‿◕</div>
        <div style="background:${body};border-radius:50%;padding:20px">
          ${face}
        </div>
        <div style="background:${clothes};border-radius:20px;padding:15px">♡</div>
      </div>
    `;
  };

  document.getElementById("save-character").onclick = () => {
    const saved = localStorage.getItem("savedCharacters") || "";
    localStorage.setItem("savedCharacters", saved + preview.innerHTML + "<hr>");
    alert("Character saved! 🌷");
  };
}

function makeCraft(area) {
  area.innerHTML = `
    <h3>Digital Craft Table ✂️</h3>
    <p>Make your own colourful greeting card!</p>
    <div class="tools">
      <label>Background <input type="color" id="craft-bg" value="#ffe1ef"></label>
      <label>Message <input id="craft-message" value="You are wonderful!" maxlength="50"></label>
      <label>Decoration
        <select id="craft-decoration">
          <option>🌸</option><option>⭐</option>
          <option>🦋</option><option>💗</option>
          <option>🌈</option><option>🌷</option>
        </select>
      </label>
    </div>
    <div id="craft-card" style="padding:60px 15px;border-radius:25px;margin:20px auto;max-width:450px">
      <div style="font-size:55px">🌸</div>
      <h2>Your special card</h2>
      <p>You are wonderful!</p>
    </div>
    <button id="update-craft">Update card</button>
    <button id="save-craft">Save card</button>
  `;

  function update() {
    const card = document.getElementById("craft-card");
    card.style.background = document.getElementById("craft-bg").value;
    card.innerHTML = `
      <div style="font-size:55px">${document.getElementById("craft-decoration").value}</div>
      <h2>${escapeText(document.getElementById("craft-message").value)}</h2>
      <p>Made with love 🌷</p>
    `;
  }

  document.getElementById("update-craft").onclick = update;
  document.getElementById("save-craft").onclick = () => {
    update();
    saveArtwork(makeCardImage(document.getElementById("craft-card")));
  };
}

function escapeText(value) {
  const el = document.createElement("div");
  el.textContent = value;
  return el.innerHTML;
}

function makeCardImage(element) {
  const canvas = document.createElement("canvas");
  canvas.width = 700;
  canvas.height = 400;
  const ctx = canvas.getContext("2d");
  ctx.fillStyle = getComputedStyle(element).backgroundColor;
  ctx.fillRect(0, 0, 700, 400);
  ctx.fillStyle = "#765477";
  ctx.textAlign = "center";
  ctx.font = "65px sans-serif";
  ctx.fillText(element.querySelector("div").textContent, 350, 140);
  ctx.font = "bold 35px sans-serif";
  ctx.fillText(element.querySelector("h2").textContent, 350, 230);
  ctx.font = "24px sans-serif";
  ctx.fillText("Made with love 🌷", 350, 290);
  return canvas.toDataURL("image/png");
}

function makePattern(area) {
  area.innerHTML = `
    <h3>Pattern Maker 🌼</h3>
    <div class="tools">
      <label>First colour <input type="color" id="pattern-a" value="#f6b8d5"></label>
      <label>Second colour <input type="color" id="pattern-b" value="#c9b5ef"></label>
      <label>Shape
        <select id="pattern-shape">
          <option value="●">Circles</option>
          <option value="★">Stars</option>
          <option value="♥">Hearts</option>
          <option value="◆">Diamonds</option>
        </select>
      </label>
    </div>
    <div id="pattern-preview" style="display:grid;grid-template-columns:repeat(6,1fr);gap:10px;padding:20px;background:#fff1f8;border-radius:20px"></div>
    <button id="generate-pattern">Generate pattern ✨</button>
    <button id="save-pattern">Save pattern</button>
  `;

  function generate() {
    const grid = document.getElementById("pattern-preview");
    grid.innerHTML = "";
    for (let i = 0; i < 36; i++) {
      const shape = document.createElement("div");
      shape.textContent = document.getElementById("pattern-shape").value;
      shape.style.fontSize = "30px";
      shape.style.color = i % 2 === 0
        ? document.getElementById("pattern-a").value
        : document.getElementById("pattern-b").value;
      grid.appendChild(shape);
    }
  }

  document.getElementById("generate-pattern").onclick = generate;
  document.getElementById("save-pattern").onclick = () => {
    generate();
    const canvas = document.createElement("canvas");
    canvas.width = 600;
    canvas.height = 600;
    const ctx = canvas.getContext("2d");
    const shape = document.getElementById("pattern-shape").value;
    for (let i = 0; i < 36; i++) {
      ctx.fillStyle = i % 2 === 0
        ? document.getElementById("pattern-a").value
        : document.getElementById("pattern-b").value;
      ctx.font = "40px sans-serif";
      ctx.textAlign = "center";
      ctx.fillText(shape, 50 + (i % 6) * 100, 55 + Math.floor(i / 6) * 100);
    }
    saveArtwork(canvas.toDataURL("image/png"));
  };

  generate();
}

showHome();

