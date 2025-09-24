<template>
  <div>
    <h2>Logging out...</h2>
  </div>
</template>

<script setup>
import { onMounted } from "vue";
import { logout } from "../services/auth";
import { useRouter } from "vue-router";

const router = useRouter();

onMounted(async () => {
  await logout();
  router.push("/login");
});
</script>
