<template>
  <div>
    <h2>Register</h2>
    <form @submit.prevent="register">
      <input v-model="email" type="email" placeholder="Email" />
      <input v-model="password" type="password" placeholder="Password" />
      <input v-model="passwordConfirmation" type="password" placeholder="Confirm Password" />
      <button type="submit">Register</button>
    </form>
    <p v-if="error">{{ error }}</p>
  </div>
</template>

<script setup>
import { ref } from "vue";
import { signUp } from "../services/auth";
import { useRouter } from "vue-router";

const email = ref("");
const password = ref("");
const passwordConfirmation = ref("");
const error = ref("");
const router = useRouter();

const register = async () => {
  try {
    await signUp(email.value, password.value, passwordConfirmation.value);
    router.push("/login");
  } catch (err) {
    error.value = "Registration failed";
  }
};
</script>
