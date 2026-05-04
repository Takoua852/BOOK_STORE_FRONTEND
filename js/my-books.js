const myBooksGrid = document.getElementById("myBooksGrid");
const loading = document.getElementById("loading");

async function loadMyBooks() {
  let books;

  if (loading) loading.style.display = "block";

  try {
    books = await apiRequest("/my/books/", "GET", null, false, true);
  } catch (e) {
    if (loading) loading.style.display = "none";
    return;
  }

  if (loading) loading.style.display = "none";

  if (!books || !Array.isArray(books)) return;

  myBooksGrid.innerHTML = "";

  if (!books.length) {
    myBooksGrid.innerHTML = `<p class="text-muted">You have no books yet.</p>`;
    return;
  }

  books.forEach((book) => {
    const imageHtml = book.cover_image
      ? `<img src="${book.cover_image}" class="book-cover" alt="${book.title}">`
      : `<div class="book-cover d-flex align-items-center justify-content-center text-muted">No cover</div>`;

    const publishButton = book.is_published
      ? `<button class="btn btn-warning btn-sm" onclick="unpublishBook(${book.id})">Unpublish</button>`
      : `<button class="btn btn-success btn-sm" onclick="publishBook(${book.id})">Publish</button>`;

    myBooksGrid.innerHTML += `
      <div class="col-md-6 col-lg-4">
        <div class="card book-card h-100">
          ${imageHtml}
          <div class="card-body">
            <h5>${book.title}</h5>
            <p class="text-muted">${book.description}</p>
            <p><strong>${book.price} €</strong></p>

            <div class="d-flex gap-2 flex-wrap">
              ${publishButton}

              <button class="btn btn-outline-dark btn-sm" onclick="editBook(${book.id})">
                Edit
              </button>

              <button class="btn btn-danger btn-sm" onclick="deleteBook(${book.id}, event)">
                Delete
              </button>
            </div>
          </div>
        </div>
      </div>
    `;
  });
}

function editBook(id) {
  window.location.href = `edit-book.html?id=${id}`;
}

async function unpublishBook(id) {
  const confirmed = confirm("Unpublish this book?");
  if (!confirmed) return;

  await apiRequest(`/my/books/${id}/unpublish/`, "DELETE", null, false, true);
  loadMyBooks();
}

async function publishBook(id) {
  await apiRequest(`/my/books/${id}/publish/`, "PATCH", null, false, true);
  loadMyBooks();
}

async function deleteBook(id, event) {
  const confirmed = confirm("Are you sure you want to delete this book?");
  if (!confirmed) return;

  const btn = event.target;
  btn.disabled = true;
  btn.innerText = "Deleting...";

  await apiRequest(`/my/books/${id}/`, "DELETE", null, false, true);
  loadMyBooks();
}

loadMyBooks();