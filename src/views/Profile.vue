<template>
  <div>
    <h2>My Profile</h2>

    <p v-if="loading">Loading...</p>
    <p v-else-if="error" style="color: red">{{ error }}</p>
    <div v-else>
      <p><strong>ID:</strong> {{ profile.id }}</p>
      <p><strong>Email:</strong> {{ profile.email }}</p>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import { getProfile } from "../services/auth";

const profile = ref(null);
const loading = ref(true);
const error = ref("");

onMounted(async () => {
  try {
    const data = await getProfile();
    profile.value = data; // es: { id: 8, email: "igormir87@gmail.com" }
  } catch (err) {
    error.value = "Failed to load profile";
  } finally {
    loading.value = false; // 🔑 IMPORTANTE
  }
});
</script>
