<script setup lang="ts">
import Left from "./Left.vue";
import Right from "./Right.vue";
</script>

<template>
<div class="container">
  <Left />
  <Right />
</div>
</template>

<style scoped>
.container {
  display: flex;
  height: 100%;
  gap: 1rem;
  overflow: hidden;
}
</style>