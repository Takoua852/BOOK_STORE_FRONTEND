const API_BASE_URL = "http://127.0.0.1:8000/api";

function getAccessToken() {
  return localStorage.getItem("accessToken");
}

function getRefreshToken() {
  return localStorage.getItem("refreshToken");
}

function isLoggedIn() {
  return !!getAccessToken();
}

function logout() {
  localStorage.removeItem("accessToken");
  localStorage.removeItem("refreshToken");
  window.location.href = "login.html";
}

async function refreshAccessToken() {
  const refreshToken = getRefreshToken();

  if (!refreshToken) {
    logout();
    return null;
  }

  const response = await fetch(`${API_BASE_URL}/users/token/refresh/`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      refresh: refreshToken,
    }),
  });

  if (!response.ok) {
    logout();
    return null;
  }

  const data = await response.json();
  localStorage.setItem("accessToken", data.access);

  return data.access;
}

async function apiRequest(
  endpoint,
  method = "GET",
  data = null,
  isFormData = false,
  requiresAuth = false,
  retry = true
) {
  const headers = {};

  if (!isFormData) {
    headers["Content-Type"] = "application/json";
  }

  const token = getAccessToken();

  if (requiresAuth && token) {
    headers["Authorization"] = `Bearer ${token}`;
  }

  if (requiresAuth && !token) {
    logout();
    return;
  }

  const options = {
    method,
    headers,
  };

  if (data) {
    options.body = isFormData ? data : JSON.stringify(data);
  }

  let response = await fetch(`${API_BASE_URL}${endpoint}`, options);

  if (response.status === 401 && requiresAuth && retry) {
    const newToken = await refreshAccessToken();

    if (!newToken) return;

    headers["Authorization"] = `Bearer ${newToken}`;

    response = await fetch(`${API_BASE_URL}${endpoint}`, options);
  }

  if (response.status === 204) {
    return null;
  }

  const result = await response.json();

  if (!response.ok) {
    throw result;
  }

  return result;
}