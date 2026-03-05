const select = document.getElementById("characterSelect");
const img = document.getElementById("characterImage");
const nameText = document.getElementById("characterName");

// Map dropdown value -> image path + display name
const characters = {
  garfield: { name: "Garfield", img: "images/garfield.jpg" },
  odie: { name: "Odie", img: "images/odie.jpg" },
  nermal: { name: "Nermal", img: "images/nermal.jpg" },
  pookie: { name: "Pookie", img: "images/pookie.jpg" },
  john: { name: "John", img: "images/john.jpg" },
};

select.addEventListener("change", () => {
  const value = select.value;

  // if somehow empty
  if (!value || !characters[value]) {
    img.style.display = "none";
    img.src = "";
    nameText.textContent = "No character selected";
    return;
  }

  const chosen = characters[value];
  nameText.textContent = chosen.name;

  img.src = chosen.img;
  img.alt = chosen.name;

  // Show image only after it loads (prevents broken look)
  img.onload = () => {
    img.style.display = "block";
  };

  // If image path is wrong, show a helpful message
  img.onerror = () => {
    img.style.display = "none";
    nameText.textContent =
      `Image not found: ${chosen.img} (check file name + images folder)`;
  };
});