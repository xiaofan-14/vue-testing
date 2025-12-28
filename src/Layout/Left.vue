<script setup lang="ts">

import MenuItem from "./MenuItem.vue";

const list = [
  {
    name: "Home",
    path: "/",
  },
  {
    name: "About",
    path: "/about",
  },
  {
    name: "Contact",
    path: "/contact",
  },
  {
    name: "Users",
    path: "/users",
  },
]
</script>

<template>
  <div class="left">
    <header class="header">
      <div class="logo"></div>
      <div>side name</div>
    </header>
    <main class="main">
      <MenuItem :list="list"/>
    </main>
    <footer class="footer">
      <div>
        <div class="logo"></div>
        <p>username</p>
      </div>
    </footer>
  </div>
</template>

<style scoped>
.left {
  width: 20%;
  padding: .8rem;
  display: flex;
  flex-direction: column;
  gap: 2rem;
  height: 100vh;
}

.header {
  display: flex;
  gap: 1rem;
  align-items: center;
}

.logo {
  width: 24px;
  height: 24px;
  background: skyblue;
  border-radius: 50%;
}

.main {
  width: 100%;
}

.footer {
  flex: 1;
  display: flex;
  align-items: flex-end;
  gap: 1rem;
}

.footer div {
  display: flex;
  gap: 1rem;
  align-items: center;
}
</style>