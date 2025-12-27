<script setup lang="ts">
import {useRouter} from 'vue-router'

const router = useRouter()

interface List {
  name: string
  // 路由路径
  path: string
}

const props = defineProps<{
  list: List[]
}>()

function to(url: string) {
  router.push(url)
}
</script>

<template>
  <div class="menu-item" v-for="item in props.list" @click="to(item.path)">
    <div class="icon"></div>
    <div class="text">{{ item.name }}</div>
  </div>
</template>

<style scoped>
.menu-item {
  display: flex;
  gap: 1rem;
  align-items: center;
  border: 1px solid #eee;
  border-radius: 100px;
  padding: .4rem;
  margin: .6rem;
}

.icon {
  width: 24px;
  height: 24px;
  background: #eee;
  border-radius: 50%;
}
</style>