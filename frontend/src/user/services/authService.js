const BASE_URL = "http://127.0.0.1:8000/api";

// ── Helper Ambil Token ──
const getToken = () => localStorage.getItem("token");

// ── Helper Header Standar (PENTING: Tambah Accept JSON) ──
const getHeaders = (withAuth = false) => {
  const headers = {
    "Content-Type": "application/json",
    "Accept": "application/json", // Memaksa Laravel kirim JSON meski error 422/500
  };
  if (withAuth) {
    headers["Authorization"] = `Bearer ${getToken()}`;
  }
  return headers;
};

// ── Centralized Request Handler (Agar kode tidak duplikat) ──
const request = async (endpoint, options = {}) => {
  const res = await fetch(`${BASE_URL}${endpoint}`, {
    ...options,
    headers: options.headers || getHeaders(options.protected),
  });

  const data = await res.json();
  
  if (!res.ok) {
    // Melempar error spesifik dari Laravel (message)
    throw new Error(data.message || "Terjadi kesalahan pada server.");
  }
  
  return data;
};

// ============================================================
// PUBLIC — Autentikasi & Reset Password
// ============================================================

export const login = async (email, password) => {
  const data = await request("/login", {
    method: "POST",
    body: JSON.stringify({ email, password }),
  });

  localStorage.setItem("token", data.token);
  localStorage.setItem("user", JSON.stringify(data.user));
  localStorage.setItem("role", data.user.role || "user");

  return data;
};

export const register = async (formData) => {
  // formData di sini sudah berisi { name, email, no_hp, password } dari RegisterForm
  return await request("/register", {
    method: "POST",
    body: JSON.stringify(formData),
  });
};

export const forgotPassword = async (email) => {
  return await request("/lupapass", {
    method: "POST",
    body: JSON.stringify({ email }),
  });
};

export const verifyOtp = async (email, otp) => {
  return await request("/verifotp", {
    method: "POST",
    body: JSON.stringify({ email, otp }),
  });
};

export const resetPassword = async (email, otp, password) => {
  return await request("/ubahpass", {
    method: "POST",
    body: JSON.stringify({ email, otp, password }),
  });
};

// ============================================================
// PROTECTED — Membutuhkan Token
// ============================================================

export const logout = async () => {
  try {
    await request("/logout", { method: "POST", protected: true });
  } catch (err) {
    console.warn("Logout di server gagal, tapi sesi lokal dihapus.");
  } finally {
    localStorage.clear(); // Hapus semua sesi
  }
};

export const getDashboardStats = async () => {
  return await request("/admin/dashboard", { method: "GET", protected: true });
};

export const getAllUsers = async () => {
  return await request("/admin/users", { method: "GET", protected: true });
};

export const deleteUser = async (id) => {
  return await request(`/admin/users/${id}`, { method: "DELETE", protected: true });
};

export const getKamera = async () => {
  return await request("/kamera", { method: "GET", protected: true });
};

export const createKamera = async (formData) => {
  return await request("/kamera", {
    method: "POST",
    protected: true,
    body: JSON.stringify(formData),
  });
};

export const deleteKamera = async (id) => {
  return await request(`/kamera/${id}`, { method: "DELETE", protected: true });
};

// ============================================================
// HELPER — Status Login & Role
// ============================================================

export const isLoggedIn = () => !!getToken();

export const getCurrentUser = () => {
  const raw = localStorage.getItem("user");
  return raw ? JSON.parse(raw) : null;
};

export const isAdmin = () => localStorage.getItem("role") === "admin";