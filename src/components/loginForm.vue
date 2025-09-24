<template>
  <div>
    <h2>Login</h2>
    <form @submit.prevent="login">
      <input v-model="email" type="email" placeholder="Email" />
      <input v-model="password" type="password" placeholder="Password" />
      <button type="submit">Login</button>
    </form>
    <p v-if="error">{{ error }}</p>
  </div>
</template>

<script setup>
import { ref } from "vue";
import { signIn } from "../services/auth";

const email = ref("");
const password = ref("");
const error = ref("");

const login = async () => {
  try {
    await signIn(email.value, password.value);
    alert("Login successful!");
  } catch (err) {
    error.value = "Invalid credentials";
  }
};
</script>
