<template>
  <div>
    <h2>Profile</h2>
    <button @click="loadProfile">Load Profile</button>
    <pre v-if="profile">{{ profile }}</pre>
    <p v-if="error" style="color:red">{{ error }}</p>
  </div>
</template>

<script setup>
import { ref } from "vue";
import { fetchProfile } from "../services/auth";

const profile = ref(null);
const error = ref("");

const loadProfile = async () => {
  try {
    profile.value = await fetchProfile();
    error.value = "";
  } catch (err) {
    error.value = "Failed to fetch profile (maybe not logged in)";
  }
};
</script>
