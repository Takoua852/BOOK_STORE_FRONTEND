const form = document.getElementById("editBookForm");
const message = document.getElementById("editMessage");

const params = new URLSearchParams(window.location.search);
const bookId = params.get("id");

async function loadBook() {
  const book = await apiRequest(`/my/books/${bookId}/`, "GET", null, false, true);

  document.getElementById("title").value = book.title;
  document.getElementById("description").value = book.description;
  document.getElementById("price").value = book.price;

  const currentCover = document.getElementById("currentCover");

  if (currentCover && book.cover_image) {
    currentCover.src = book.cover_image;
    currentCover.style.display = "block";
  }
}

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const formData = new FormData();

  formData.append("title", document.getElementById("title").value);
  formData.append("description", document.getElementById("description").value);
  formData.append("price", document.getElementById("price").value);

  const coverImage = document.getElementById("coverImage").files[0];

  if (coverImage) {
    formData.append("cover_image", coverImage);
  }

  try {
    await apiRequest(`/my/books/${bookId}/`, "PATCH", formData, true, true);

    message.className = "mt-3 small text-success";
    message.textContent = "Book updated successfully.";

    setTimeout(() => {
      window.location.href = "my-books.html";
    }, 800);
  } catch (error) {
    console.log(error);
    message.className = "mt-3 small text-danger";
    message.textContent = "Update failed.";
  }
});

loadBook();