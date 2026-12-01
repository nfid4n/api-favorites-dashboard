
// ==========================================
// 1. APPLICATION STATE (Single Source of Truth)
// ==========================================

const state = {
  items: [],
  favorites: [],
  loading: false,
  error: null
};

const url = "https://dummyjson.com/products?limit=194";
const STORAGE_KEY = "my_app_favorites_v1";


// ==========================================
// 2. DOM REFERENCES
// ==========================================

const searchInput = document.querySelector("#search-input");
const searchBtn = document.querySelector("#search-btn");
const resetBtn = document.querySelector("#reset-btn");
const statusMsg = document.querySelector("#status-msg");
const resultsGrid = document.querySelector("#results-grid");
const resultsCount = document.querySelector("#results-count");
const favsList = document.querySelector("#favs-list");
const favsCount = document.querySelector("#favs-count");


// ==========================================
// 3. ESCAPE HTML
// ==========================================

function escapeHTML(value) {
  return String(value ?? "").replace(/[&<>"']/g, character => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[character]);
}


// ==========================================
// 4. RENDER FUNCTION (Milestone 2)
// ==========================================

function render() {

  // A. Display loading and error messages

  if (state.loading) {
    statusMsg.textContent = "⏳ Fetching products from API...";
    statusMsg.style.color = "var(--primary)";

  } else if (state.error) {
    statusMsg.textContent = `⚠️ ${state.error}`;
    statusMsg.style.color = "var(--accent)";

  } else {
    statusMsg.textContent = state.items.length
      ? "Products loaded successfully."
      : "";

    statusMsg.style.color = "var(--text-muted)";
  }


  // B. Update count badges

  resultsCount.textContent = `${state.items.length} items`;
  favsCount.textContent = `${state.favorites.length} saved`;


  // C. Render available products

  if (state.loading && state.items.length === 0) {

    resultsGrid.innerHTML =
      '<div class="empty-state">Loading products...</div>';

  } else if (state.items.length === 0) {

    resultsGrid.innerHTML =
      '<div class="empty-state">No products found. Try another keyword.</div>';

  } else {

    resultsGrid.innerHTML = state.items.map(item => {

      const alreadySaved = state.favorites.some(
        fav => String(fav.id) === String(item.id)
      );

      return `
        <article class="item-card">

          <div style="display:flex; gap:12px; align-items:center;">

            <img
              src="${escapeHTML(item.thumbnail)}"
              alt="${escapeHTML(item.title)}"
              style="width:65px;height:65px;object-fit:cover;border-radius:6px;"
            >

            <div>
              <h4>${escapeHTML(item.title)}</h4>

              <small>
                Brand: ${escapeHTML(item.brand || "N/A")}
              </small>

              <br>

              <small>
                Price: RM ${escapeHTML(item.price)}
              </small>

              <br>

              <small>
                Rating: ${escapeHTML(item.rating)} / 5
              </small>

            </div>

          </div>

          <button
            class="btn-save"
            type="button"
            data-id="${escapeHTML(item.id)}"
            ${alreadySaved ? "disabled" : ""}
          >
            ${alreadySaved ? "Saved" : "Save"}
          </button>

        </article>
      `;

    }).join("");

  }


  // D. Render favorites list

  if (state.favorites.length === 0) {

    favsList.innerHTML =
      '<div class="empty-state">No favorites saved yet. Click Save on any product.</div>';

  } else {

    favsList.innerHTML = state.favorites.map(fav => `

      <article class="item-card">

        <div style="display:flex; gap:12px; align-items:center;">

          <img
            src="${escapeHTML(fav.thumbnail)}"
            alt="${escapeHTML(fav.title)}"
            style="width:65px;height:65px;object-fit:cover;border-radius:6px;"
          >

          <div>
            <h4>${escapeHTML(fav.title)}</h4>

            <small>
              Price:  RM ${escapeHTML(fav.price)}
            </small>

            <br>

            <small>
              ID: #${escapeHTML(fav.id)}
            </small>
          </div>

        </div>

        <button
          class="btn-remove"
          type="button"
          data-id="${escapeHTML(fav.id)}"
        >
          Remove
        </button>

      </article>

    `).join("");

  }

}


// ==========================================
// 5. FETCH DATA FROM API (Milestone 1)
// ==========================================

async function fetchItems(filterText = "") {

  state.loading = true;
  state.error = null;

  render();

  try {

    // Step 1: Send API request

    const response = await fetch(url);


    // Step 2: Check response status

    if (!response.ok) {
      throw new Error(
        `Request failed: HTTP ${response.status}`
      );
    }


    // Step 3: Convert response into JSON

    const data = await response.json();


    // Step 4: Validate API data

    if (!data || !Array.isArray(data.products)) {
      throw new Error("Unexpected API response format.");
    }


    // Step 5: Filter products by keyword

    const filtered = filterText
      ? data.products.filter(item =>
          item.title.toLowerCase().includes(filterText.toLowerCase())
        ).slice(0, 8)

      : data.products.slice(0, 8);


    // Step 6: Update application state

    state.items = filtered;

  } catch (error) {

    state.items = [];

    state.error = error instanceof TypeError
      ? "Unable to connect. Check your internet connection."
      : error.message || "Something went wrong.";

  } finally {

    // Step 7: Stop loading and update interface

    state.loading = false;

    render();

  }

}


// ==========================================
// 6. LOCALSTORAGE (Milestone 4)
// ==========================================


// A. Save favorites into browser storage

function saveFavorites() {

  try {

    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(state.favorites)
    );

    return true;

  } catch (error) {

    console.error("Could not save favorites:", error);

    state.error = "Unable to save favorites in this browser.";

    return false;

  }

}


// B. Load saved favorites when opening website

function loadFavorites() {

  try {

    const storedData = localStorage.getItem(STORAGE_KEY);

    const parsedData = storedData
      ? JSON.parse(storedData)
      : [];


    // Validate stored information

    state.favorites = Array.isArray(parsedData)
      ? parsedData.filter(item =>
          item &&
          item.id !== undefined &&
          typeof item.title === "string"
        )
      : [];

  } catch (error) {

    console.warn("Invalid saved favorites:", error);

    state.favorites = [];

  }

}


// ==========================================
// 7. FAVORITE ACTIONS (Milestone 3)
// ==========================================


// A. Add product to favorites

function addFavorite(id) {

  const itemToAdd = state.items.find(
    item => String(item.id) === String(id)
  );

  const alreadySaved = state.favorites.some(
    item => String(item.id) === String(id)
  );


  if (itemToAdd && !alreadySaved) {

    state.favorites.push(itemToAdd);

    saveFavorites();

    render();

  }

}


// B. Remove product from favorites

function removeFavorite(id) {

  state.favorites = state.favorites.filter(
    item => String(item.id) !== String(id)
  );

  saveFavorites();

  render();

}


// ==========================================
// 8. EVENT LISTENERS & EVENT DELEGATION
// ==========================================


// A. Search button

searchBtn.addEventListener("click", () => {

  fetchItems(searchInput.value.trim());

});


// B. Press Enter to search

searchInput.addEventListener("keydown", event => {

  if (event.key === "Enter") {

    fetchItems(searchInput.value.trim());

  }

});


// C. Show All button

resetBtn.addEventListener("click", () => {

  searchInput.value = "";

  fetchItems();

});


// D. Event delegation for Save buttons

resultsGrid.addEventListener("click", event => {

  const saveButton = event.target.closest(".btn-save");

  if (saveButton && !saveButton.disabled) {

    addFavorite(saveButton.dataset.id);

  }

});


// E. Event delegation for Remove buttons

favsList.addEventListener("click", event => {

  const removeButton = event.target.closest(".btn-remove");

  if (removeButton) {

    removeFavorite(removeButton.dataset.id);

  }

});


// ==========================================
// 9. INITIAL APPLICATION STARTUP
// ==========================================


// Load saved favorites first

loadFavorites();


// Display initial interface

render();


// Fetch products from DummyJSON API

fetchItems();
