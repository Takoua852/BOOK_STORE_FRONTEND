const booksGrid = document.getElementById("booksGrid");
const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");
const logoutBtn = document.getElementById("logoutBtn");
const loginLink = document.getElementById("loginLink");
const loading = document.getElementById("loading");

async function loadBooks(searchTerm = "") {
  if (!booksGrid) return;

  if (loading) loading.style.display = "block";

  try {
    const endpoint = searchTerm
      ? `/books/?search=${encodeURIComponent(searchTerm)}`
      : "/books/";

    const books = await apiRequest(endpoint);

    booksGrid.innerHTML = "";

    if (!books || !books.length) {
      booksGrid.innerHTML = `<p class="text-muted">No books found.</p>`;
      return;
    }

    books.forEach((book) => {
      const imageHtml = book.cover_image
        ? `<img src="${book.cover_image}" class="book-cover" alt="${book.title}">`
        : `<div class="book-cover d-flex align-items-center justify-content-center text-muted">No cover</div>`;

      booksGrid.innerHTML += `
        <div class="col-md-6 col-lg-4">
          <div class="card book-card h-100" onclick="openBook(${book.id})" style="cursor:pointer;">
            ${imageHtml}
            <div class="card-body">
              <div class="d-flex justify-content-between align-items-start mb-2 gap-2">
                <h5 class="card-title">${book.title}</h5>
                <span class="price-badge">${book.price} €</span>
              </div>
              <p class="card-text text-muted">${book.description}</p>
              <p class="small mb-0">by <strong>${book.author}</strong></p>
            </div>
          </div>
        </div>
      `;
    });
  } catch (error) {
    console.log(error);
    booksGrid.innerHTML = `<p class="text-danger">Books could not be loaded.</p>`;
  } finally {
    if (loading) loading.style.display = "none";
  }
}

searchBtn?.addEventListener("click", () => {
  loadBooks(searchInput.value.trim());
});

searchInput?.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    loadBooks(searchInput.value.trim());
  }
});

if (loginLink && logoutBtn) {
  if (isLoggedIn()) {
    loginLink.style.display = "none";
    logoutBtn.style.display = "inline-block";
  } else {
    loginLink.style.display = "inline-block";
    logoutBtn.style.display = "none";
  }
}

logoutBtn?.addEventListener("click", () => {
  localStorage.removeItem("accessToken");
  localStorage.removeItem("refreshToken");
  window.location.href = "login.html";
});
function openBook(id) {
  window.location.href = `book-detail.html?id=${id}`;
}
loadBooks();