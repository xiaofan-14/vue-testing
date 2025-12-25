<script setup lang="ts">
const list = [
  {key: 'home', name: '首页'},
  {key: 'list', name: '列表'},
  {key: 'user', name: '用户'},
  {key: 'setting', name: '设置'},
]
</script>

<template>
  <div class="top-bar">
    <div class="left">
      <div class="logo"></div>
      <div class="list">
        <div v-for="item in list" :key="item.key">
          {{ item.name }}
        </div>
      </div>
    </div>
    <div class="right">
      <div class="list" style="justify-content: end;">
        <div v-for="item in list" :key="item.key">
          {{ item.name }}
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.top-bar {
  position: fixed;
  width: 100%;
  height: 60px;
  background: white;
  display: flex;
  align-items: center;
}

.left {
  flex: 1;
  display: flex;
  gap: 1rem;
  align-items: center;
}

.right {
  flex: 3;
  display: flex;
  gap: 1rem;
  align-items: center;
  justify-content: flex-end;
}

.list {
  display: flex;
  gap: 1rem;
}

.logo {
  width: 24px;
  height: 24px;
  background: skyblue;
  border-radius: 50%;
}
</style>