const booksGrid = document.getElementById("booksGrid");
const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");
const logoutBtn = document.getElementById("logoutBtn");
const bookForm = document.getElementById("bookForm");
const bookMessage = document.getElementById("bookMessage");

const loading = document.getElementById("loading");
loading.style.display = "block";
async function loadBooks(searchTerm = "") {
    if (!booksGrid) return;

    const endpoint = searchTerm ? `/books/?search=${searchTerm}` : "/books/";
    const books = await apiRequest(endpoint);
    booksGrid.innerHTML = "";

    if (!books.length) {
        booksGrid.innerHTML = `<p class="text-muted">No books found.</p>`;
        return;
    }

    books.forEach((book) => {
        const imageUrl = book.cover_image;
        const imageHtml = imageUrl
            ? `<img src="${imageUrl}" class="book-cover" alt="${book.title}">`
            : `<div class="book-cover d-flex align-items-center justify-content-center text-muted">No cover</div>`;
        booksGrid.innerHTML += `
      <div class="col-md-6 col-lg-4">
        <div class="card book-card h-100">
          ${imageHtml}
          <div class="card-body">
            <div class="d-flex justify-content-between align-items-start mb-2">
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
}
loading.style.display = "none";
searchBtn?.addEventListener("click", () => {
    loadBooks(searchInput.value.trim());
});
const loginLink = document.getElementById("loginLink");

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

bookForm?.addEventListener("submit", async (event) => {
    event.preventDefault();

    const formData = new FormData();
    formData.append("title", document.getElementById("title").value);
    formData.append("description", document.getElementById("description").value);
    formData.append("price", document.getElementById("price").value);
    formData.append("cover_image", document.getElementById("coverImage").files[0]);

    const data = await apiRequest("/my/books/", "POST", formData, true, true); if (data?.id) {
        bookMessage.className = "mt-3 small text-success";
        bookMessage.textContent = "Book successfully created.";
        bookForm.reset();
    } else {
        bookMessage.className = "mt-3 small text-danger";
        bookMessage.textContent = "Book could not be created.";
    }
});

loadBooks();