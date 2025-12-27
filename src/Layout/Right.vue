<script setup lang="ts">

import TopBar from "./TopBar.vue";
</script>

<template>
  <div class="right">
    <TopBar />
    <div class="content">
      <router-view />
    </div>
  </div>
</template>

<style scoped>
.right {
  flex: 1;
}
.content {
  height: 100%;
  margin-top: 60px;
  border: 1px solid red;
}
</style>