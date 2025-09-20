// =============================
// DOM Elements
// =============================
let addnote = document.querySelector("#addBtn");
let formcontainer = document.querySelector("#noteForm"); 

// Form fields
const nameInput = document.querySelector("#name");
const hometownInput = document.querySelector("#hometown");
const bookingsInput = document.querySelector("#bookings");
const imageInput = document.querySelector("#image");

// Form itself
const createNoteForm = document.querySelector("#createNoteForm");

// Buttons
const closeBtn = document.querySelector("#closeForm");
const upBtn = document.querySelector("#upBtn");
const downBtn = document.querySelector("#downBtn");

// Card container
const cardsContainer = document.querySelector(".stack");

let currentIndex = 0;

// Ensure we have an inner track to slide
function ensureTrack() {
  let track = cardsContainer.querySelector(".cards-track");
  if (!track) {
    track = document.createElement("div");
    track.className = "cards-track";
    cardsContainer.appendChild(track);
  }
  return track;
}

addnote.addEventListener("click", function () {
  formcontainer.style.display = "flex"; 
  document.body.classList.add("form-open");
});

closeBtn.addEventListener("click", function () {
  formcontainer.style.display = "none";
  document.body.classList.remove("form-open");
});


// Save to localStorage

function savetolocalstorage(obj) {
  let oldtask = JSON.parse(localStorage.getItem("tasks")) || [];
  oldtask.push(obj);
  localStorage.setItem("tasks", JSON.stringify(oldtask));
}

function createCard(imageUrl, name, hometown, bookings, selectedColor) {
  const card = document.createElement("div");
  card.classList.add("card");
  
  // Apply the selected color as background
  card.style.backgroundColor = selectedColor;

  const img = document.createElement("img");
  img.src = imageUrl;
  img.alt = "profile";
  img.classList.add("avatar");

  const h3 = document.createElement("h3");
  h3.classList.add("name");
  h3.textContent = name;

  const hometownDiv = document.createElement("div");
  hometownDiv.classList.add("details");
  const hometownLabel = document.createElement("p");
  hometownLabel.textContent = "Home town";
  const hometownValue = document.createElement("span");
  hometownValue.textContent = hometown;
  hometownDiv.appendChild(hometownLabel);
  hometownDiv.appendChild(hometownValue);

  const bookingDiv = document.createElement("div");
  bookingDiv.classList.add("details");
  const bookingLabel = document.createElement("p");
  bookingLabel.textContent = "Bookings";
  const bookingValue = document.createElement("span");
  bookingValue.textContent = bookings + " times";
  bookingDiv.appendChild(bookingLabel);
  bookingDiv.appendChild(bookingValue);

  // Create color dots on the right side
  const colorDotsContainer = document.createElement("div");
  colorDotsContainer.classList.add("card-colors");
  
  const colors = ["#000000", "#8B5CF6", "#F97316", "#10B981"];
  colors.forEach(color => {
    const dot = document.createElement("div");
    dot.classList.add("card-color-dot");
    dot.style.backgroundColor = color;
    
    // Mark the selected color as active
    if (color === selectedColor) {
      dot.classList.add("active");
    }
    
    colorDotsContainer.appendChild(dot);
  });

  card.appendChild(img);
  card.appendChild(h3);
  card.appendChild(hometownDiv);
  card.appendChild(bookingDiv);
  card.appendChild(colorDotsContainer);

  return card;
}
function addcards() {
  const track = ensureTrack();
  track.innerHTML = ""; // clear old cards

  const alltasks = JSON.parse(localStorage.getItem("tasks")) || [];
  alltasks.forEach(task => {
    const newCard = createCard(task.image, task.name, task.hometown, task.bookings, task.color || "#000000");
    track.appendChild(newCard);
  });

  currentIndex = Math.max(0, alltasks.length - 1);
  updateSlide();
}

createNoteForm.addEventListener("submit", function (evt) {
  evt.preventDefault();

  // Trim values
  const nameVal = nameInput.value.trim();
  const hometownVal = hometownInput.value.trim();
  const bookingsVal = bookingsInput.value.trim();
  const imageVal = imageInput.value.trim();
  
  // Get selected color
  const selectedColorElement = document.querySelector('input[name="cardColor"]:checked');
  const selectedColor = selectedColorElement ? selectedColorElement.value : "#000000";

  // Validation checks
  if (nameVal === "" || hometownVal === "" || bookingsVal === "" || imageVal === "") {
    alert("⚠️ Please fill in all fields before submitting.");
    return;
  }

  if (isNaN(bookingsVal) || bookingsVal <= 0) {
    alert("⚠️ Bookings must be a positive number.");
    return;
  }

  // ✅ Passed validation → save card with color
  savetolocalstorage({
    image: imageVal,
    name: nameVal,
    bookings: bookingsVal,
    hometown: hometownVal,
    color: selectedColor
  });

  // Reset form after submit
  createNoteForm.reset();
  // Reset color selection to black (first option)
  const blackColorInput = document.querySelector('input[name="cardColor"][value="#000000"]');
  if (blackColorInput) {
    blackColorInput.checked = true;
  }

  // Close form
  formcontainer.style.display = "none";
  document.body.classList.remove("form-open");

  // Refresh cards
  addcards();
});


// Slider Controls

function updateSlide() {
  const cards = document.querySelectorAll(".card");
  const track = ensureTrack();
  if (cards.length === 0) return;

  const cardHeight = cards[0].offsetHeight;
  track.style.transform = `translateY(-${currentIndex * cardHeight}px)`;
}

function updateSliderButtons() {
  const cards = document.querySelectorAll(".card");
  upBtn.disabled = currentIndex === 0;
  downBtn.disabled = currentIndex >= cards.length - 1 || cards.length === 0;
}

upBtn.addEventListener("click", () => {
  if (currentIndex > 0) {
    currentIndex--;
    updateSlide();
    updateSliderButtons();
  }
});

downBtn.addEventListener("click", () => {
  const cards = document.querySelectorAll(".card");
  if (currentIndex < cards.length - 1) {
    currentIndex++;
    updateSlide();
    updateSliderButtons();
  }
});

addcards();