const bookForm = document.getElementById("bookForm");
const bookMessage = document.getElementById("bookMessage");

bookForm?.addEventListener("submit", async (event) => {
  event.preventDefault();

  const submitBtn = event.target.querySelector("button");
  submitBtn.disabled = true;
  submitBtn.innerText = "Publishing...";

  try {
    const formData = new FormData();

    formData.append("title", document.getElementById("title").value);
    formData.append("description", document.getElementById("description").value);
    formData.append("price", document.getElementById("price").value);

    const coverImage = document.getElementById("coverImage").files[0];

    if (coverImage) {
      formData.append("cover_image", coverImage);
    }

    const data = await apiRequest("/my/books/", "POST", formData, true, true);

    if (data?.id) {
      bookMessage.className = "mt-3 small text-success";
      bookMessage.textContent = "Book successfully created.";
      bookForm.reset();

      setTimeout(() => {
        window.location.href = "my-books.html";
      }, 800);
    }
  } catch (error) {
    console.log(error);
    bookMessage.className = "mt-3 small text-danger";
    bookMessage.textContent = "Book could not be created.";
  } finally {
    submitBtn.disabled = false;
    submitBtn.innerText = "Publish Book";
  }
});