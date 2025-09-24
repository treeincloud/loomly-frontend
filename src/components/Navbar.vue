<template>
  <nav>
    <router-link to="/login">Login</router-link> |
    <router-link to="/register">Register</router-link> |
    <router-link to="/profile">Profile</router-link> |
    <router-link to="/logout">Logout</router-link>
  </nav>
</template>

<script setup>
// niente da fare qui per ora
</script>

<style scoped>
nav {
  background: #333;
  padding: 1em;
}
a {
  color: white;
  margin-right: 10px;
  text-decoration: none;
}
a.router-link-exact-active {
  font-weight: bold;
}
</style>
