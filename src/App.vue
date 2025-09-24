<script setup>
import Navbar from "./components/Navbar.vue";
</script>

<template>
  <div>
    <Navbar />
    <router-view />
  </div>
</template>

<style>
body {
  font-family: Arial, sans-serif;
}
</style>
