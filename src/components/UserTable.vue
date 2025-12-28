<script setup lang="ts">
import type {User} from "../type.ts";

interface TableColumn {
  label: string;
  prop: string;
  slotName?: string;
}

defineProps<{
  data: User[];
  columns: TableColumn[];
}>();
</script>

<template>
  <div class="w-full overflow-hidden border border-gray-200 rounded-lg shadow-sm">
    <table class="w-full text-sm text-left bg-white">
      <thead class="bg-gray-50 border-b border-gray-200 text-gray-500 uppercase text-[12px] tracking-wider">
      <tr>
        <th v-for="col in columns" :key="col.prop" class="px-6 py-3 font-medium">
          {{ col.label }}
        </th>
      </tr>
      </thead>

      <tbody class="divide-y divide-gray-100">
      <tr v-for="(row, index) in data" :key="index" class="hover:bg-gray-50 transition-colors">
        <td v-for="col in columns" :key="col.prop" class="px-6 py-4 text-gray-600 whitespace-nowrap">
          <slot v-if="col.slotName" :name="col.slotName" :row="row">
            {{ row[col.prop] }}
          </slot>
          <template v-else>
            {{ row[col.prop] }}
          </template>
        </td>
      </tr>
      </tbody>
    </table>
  </div>
</template>
