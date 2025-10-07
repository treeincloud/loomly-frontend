# Loomly Frontend

Frontend built with **Vue 3 + Vite**.  
Provides user authentication (JWT) and profile management by integrating with the Loomly Rails API backend.

---

## Requirements

- Node.js >= 18
- npm (or yarn/pnpm)
- Loomly Backend running locally on `http://localhost:3000`

---

## Install

```npm install```

# Start app locally

```npm run dev```

## Deploy

```npm run build```

## Structure

src/
 ├─ components/
 │   └─ Navbar.vue
 ├─ views/
 │   ├─ Login.vue
 │   ├─ Register.vue
 │   ├─ Profile.vue
 │   └─ Logout.vue
 ├─ services/
 │   ├─ api.js       # Axios instance
 │   └─ auth.js      # Auth helpers (login, register, logout, getProfile)
 └─ router/
     └─ index.js     # Vue Router setup
