const loginForm = document.getElementById("loginForm");
const registerForm = document.getElementById("registerForm");

const loginMessage = document.getElementById("loginMessage");
const registerMessage = document.getElementById("registerMessage");

loginForm?.addEventListener("submit", async (event) => {
    event.preventDefault();

    try {
        const data = await apiRequest("/users/login/", "POST", {
            email: document.getElementById("email").value,
            password: document.getElementById("password").value,
        });

        localStorage.setItem("accessToken", data.access);
        localStorage.setItem("refreshToken", data.refresh);

        window.location.href = "index.html";
    } catch (error) {
        loginMessage.textContent = "Login fehlgeschlagen.";
    }
});

registerForm?.addEventListener("submit", async (event) => {
    event.preventDefault();

    try {
        await apiRequest("/users/register/", "POST", {
            username: document.getElementById("username").value,
            email: document.getElementById("email").value,
            author_pseudonym: document.getElementById("authorPseudonym").value,
            password: document.getElementById("password").value,
            confirm_password: document.getElementById("confirmPassword").value,
        });

        window.location.href = "login.html";
    } catch (error) {
        console.log(error);
        registerMessage.textContent = JSON.stringify(error);
    }
});