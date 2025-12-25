// --- 1. SELECT DOM ELEMENTS ---
const inputField = document.querySelector(".Input_item");
const addBtn = document.querySelector(".add-item-confirm-btn");
const cardsContainer = document.querySelector(".cards-place");
const navFocusBtn = document.querySelector(".nav-add-btn");
const navClearBtn = document.querySelector(".nav-delete-btn");

// --- 2. STATE MANAGEMENT ---
// Try to load from LocalStorage, otherwise start with empty array
let itemList = JSON.parse(localStorage.getItem("grocery_list")) || [];

// --- 3. CORE FUNCTIONS ---

// SAVE: Persist data to browser memory
function saveToStorage() {
  localStorage.setItem("grocery_list", JSON.stringify(itemList));
}

// RENDER: Wipe the screen and rebuild from the State
function renderItems() {
  cardsContainer.innerHTML = ""; // Clear current list

  itemList.forEach((text, index) => {
    // Create the Card Container
    const card = document.createElement("div");
    card.classList.add("created_cards");

    // Create Text Span
    const textSpan = document.createElement("span");
    textSpan.textContent = text;

    // Create Delete 'X' Button
    const deleteBtn = document.createElement("div");
    deleteBtn.classList.add("card-delete-btn");
    deleteBtn.textContent = "X";

    // Add Click Event to Delete Button
    deleteBtn.onclick = () => deleteItem(index);

    // Assemble Card
    card.appendChild(textSpan);
    card.appendChild(deleteBtn);
    cardsContainer.appendChild(card);
  });
}

// ADD ITEM
function addItem() {
  const text = inputField.value.trim(); // Remove whitespace

  if (text !== "") {
    itemList.push(text); // 1. Update State
    saveToStorage();     // 2. Save
    renderItems();       // 3. Render
    inputField.value = ""; // Clear Input
    inputField.focus();    // Keep focus for fast typing
  } else {
    alert("Please enter an item name!");
  }
}

// DELETE ITEM
function deleteItem(index) {
  // Remove 1 item at the specific index
  itemList.splice(index, 1);
  saveToStorage();
  renderItems();
}

// CLEAR ALL
function clearAll() {
  if (confirm("Are you sure you want to delete everything?")) {
    itemList = []; // Empty state
    saveToStorage();
    renderItems();
  }
}

// --- 4. EVENT LISTENERS ---

// Click "Add" button
addBtn.addEventListener("click", addItem);

// Press "Enter" key in input
inputField.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    addItem();
  }
});

// Top Nav "Focus Input" button
navFocusBtn.addEventListener("click", () => {
  inputField.focus();
});

// Top Nav "Clear All" button
navClearBtn.addEventListener("click", clearAll);

// --- 5. INITIALIZATION ---
// Run on page load
renderItems();