<script setup lang="ts">
import {onMounted, ref} from "vue";
import httpRequest from "../api/request.ts";
import type {User} from "../type.ts";
import UserTable from "../components/UserTable.vue";

const list = ref<User[]>([])

async function getUserList(){
  list.value = await httpRequest.get("/users") as User[]
}

const tableConfig = [
  { label: 'ID', prop: 'id', slotName: 'idSlot' },
  { label: 'Name', prop: 'name' },
  { label: 'Email', prop: 'email', slotName: 'emailSlot' },
  { label: '', prop: 'action', slotName: 'actionSlot' }, // 操作列
];

const manage = (row: any) => alert('Managing ' + row.name);

onMounted(async ()=>{
  await getUserList()
})
</script>

<template>
  <div class="p-8 bg-gray-50 min-h-screen">
    <div class="max-w-4xl mx-auto">
      <h1 class="text-2xl font-bold mb-6 text-gray-900">Users</h1>

      <UserTable :data="list" :columns="tableConfig">
        <template #idSlot="{ row }">
          <span class="font-mono text-black font-semibold">#{{ row.id }}</span>
        </template>

        <template #emailSlot="{ row }">
          <span class="text-gray-400 hover:text-black cursor-pointer transition-colors">
            {{ row.email }}
          </span>
        </template>

        <template #actionSlot="{ row }">
          <button @click="manage(row)" class="text-gray-900 bg-white border border-gray-200 px-3 py-1 rounded-md text-xs hover:border-black transition-all">
            Manage
          </button>
        </template>
      </UserTable>
    </div>
  </div>
</template>

<style scoped>
.container { padding: 20px; }
</style>
