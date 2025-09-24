<template>
  <div>
    <h2>Sign Up</h2>
    <form @submit.prevent="register">
      <input v-model="email" type="email" placeholder="Email" />
      <input v-model="password" type="password" placeholder="Password" />
      <input
        v-model="passwordConfirmation"
        type="password"
        placeholder="Confirm Password"
      />
      <button type="submit">Register</button>
    </form>
    <p v-if="error" style="color:red">{{ error }}</p>
    <p v-if="success" style="color:green">{{ success }}</p>
  </div>
</template>

<script setup>
import { ref } from "vue";
import { signUp } from "../services/auth";

const email = ref("");
const password = ref("");
const passwordConfirmation = ref("");
const error = ref("");
const success = ref("");

const register = async () => {
  try {
    await signUp(email.value, password.value, passwordConfirmation.value);
    success.value = "User registered successfully!";
    error.value = "";
  } catch (err) {
    error.value = "Registration failed";
    success.value = "";
  }
};
</script>
