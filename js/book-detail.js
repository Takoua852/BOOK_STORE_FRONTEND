const container = document.getElementById("bookDetail");

const params = new URLSearchParams(window.location.search);
const bookId = params.get("id");

async function loadBook() {
  const book = await apiRequest(`/books/${bookId}/`);

  container.innerHTML = `
    <div class="row">
      <div class="col-md-5">
        <img src="${book.cover_image}" class="img-fluid rounded">
      </div>

      <div class="col-md-7">
        <h1>${book.title}</h1>
        <p class="text-muted">by ${book.author}</p>

        <p>${book.description}</p>

        <h4>${book.price} €</h4>
      </div>
    </div>
  `;
}

loadBook();