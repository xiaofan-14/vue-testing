<script setup lang="ts">
import { ref } from 'vue';
// 建议安装 lucide-vue-next 图标库以获得最佳视觉效果
import { Cpu, Thermometer, Activity, Terminal, Layers, Info, Network, Monitor } from 'lucide-vue-next';

// 状态管理
const activeTab = ref('system');

const tabs = [
  { id: 'system', name: '系统状态', icon: Cpu },
  { id: 'ros2', name: '机器人关节', icon: Layers },
  { id: 'ssh', name: '远程终端', icon: Terminal },
];
</script>

<template>
  <div class="min-h-screen bg-slate-50 p-6 font-sans text-slate-900">
    <div class="max-w-[1600px] mx-auto grid grid-cols-12 gap-6">
      <aside class="col-span-12 lg:col-span-4 xl:col-span-3 space-y-6">
        <div class="aspect-video bg-slate-900 rounded-2xl shadow-lg border border-slate-800 flex flex-col items-center justify-center relative overflow-hidden group">
          <div class="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-transparent"></div>
          <Monitor class="w-12 h-12 text-slate-700 mb-2 group-hover:text-blue-400 transition-colors" />
          <span class="text-slate-500 text-sm font-medium">WebRTC 视频流预留</span>
          <div class="absolute top-4 left-4 flex items-center gap-2">
            <span class="relative flex h-3 w-3">
              <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
              <span class="relative inline-flex rounded-full h-3 w-3 bg-red-500"></span>
            </span>
            <span class="text-[10px] text-slate-400 uppercase tracking-widest font-bold">Offline</span>
          </div>
        </div>

        <div class="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 space-y-6">
          <h2 class="flex items-center gap-2 text-lg font-bold text-slate-800">
            <Info class="w-5 h-5 text-blue-500" /> 设备详情
          </h2>

          <div class="space-y-4">
            <div class="p-3 bg-slate-50 rounded-xl">
              <p class="text-xs text-slate-400 uppercase font-bold tracking-tighter mb-1">OS Distribution</p>
              <p class="text-sm font-semibold text-slate-700">Ubuntu 22.04.3 LTS (Jammy Jellyfish)</p>
            </div>

            <div class="p-3 bg-slate-50 rounded-xl">
              <p class="text-xs text-slate-400 uppercase font-bold tracking-tighter mb-1">Kernel Version</p>
              <p class="text-sm font-mono text-slate-700">5.15.0-88-generic</p>
            </div>

            <div class="p-3 bg-slate-50 rounded-xl">
              <p class="text-xs text-slate-400 uppercase font-bold tracking-tighter mb-1 flex items-center gap-1">
                <Network class="w-3 h-3" /> Network Interface
              </p>
              <div class="flex justify-between items-center mt-1">
                <span class="text-sm font-semibold text-slate-700">eth0 (Static)</span>
                <span class="text-xs font-mono bg-blue-100 text-blue-600 px-2 py-0.5 rounded">192.168.1.105</span>
              </div>
            </div>
          </div>
        </div>
      </aside>

      <main class="col-span-12 lg:col-span-8 xl:col-span-9">
        <div class="bg-white rounded-2xl shadow-sm border border-slate-100 h-full flex flex-col overflow-hidden">

          <div class="flex border-b border-slate-100 bg-slate-50/50 p-2 gap-2">
            <button
                v-for="tab in tabs"
                :key="tab.id"
                @click="activeTab = tab.id"
                :class="[
                'flex items-center gap-2 px-6 py-3 text-sm font-medium transition-all duration-200 rounded-xl',
                activeTab === tab.id
                  ? 'bg-white text-blue-600 shadow-sm ring-1 ring-slate-200'
                  : 'text-slate-500 hover:text-slate-700 hover:bg-slate-100'
              ]"
            >
              <component :is="tab.icon" class="w-4 h-4" />
              {{ tab.name }}
            </button>
          </div>

          <div class="flex-1 p-8">
            <div v-if="activeTab === 'system'" class="grid grid-cols-1 md:grid-cols-3 gap-6 animate-in fade-in slide-in-from-bottom-2 duration-300">
              <div class="p-6 border border-slate-100 rounded-2xl bg-gradient-to-br from-white to-slate-50">
                <div class="flex justify-between items-start mb-4">
                  <div class="p-2 bg-blue-100 rounded-lg text-blue-600"><Cpu class="w-6 h-6" /></div>
                  <span class="text-2xl font-bold">24%</span>
                </div>
                <h3 class="font-bold text-slate-800">CPU Usage</h3>
                <div class="w-full bg-slate-200 h-1.5 rounded-full mt-3">
                  <div class="bg-blue-500 h-1.5 rounded-full" style="width: 24%"></div>
                </div>
              </div>

              <div class="p-6 border border-slate-100 rounded-2xl bg-gradient-to-br from-white to-slate-50">
                <div class="flex justify-between items-start mb-4">
                  <div class="p-2 bg-purple-100 rounded-lg text-purple-600"><Activity class="w-6 h-6" /></div>
                  <span class="text-2xl font-bold">4.2<span class="text-sm text-slate-400 font-normal">/16GB</span></span>
                </div>
                <h3 class="font-bold text-slate-800">Memory</h3>
                <div class="w-full bg-slate-200 h-1.5 rounded-full mt-3">
                  <div class="bg-purple-500 h-1.5 rounded-full" style="width: 35%"></div>
                </div>
              </div>

              <div class="p-6 border border-slate-100 rounded-2xl bg-gradient-to-br from-white to-slate-50">
                <div class="flex justify-between items-start mb-4">
                  <div class="p-2 bg-orange-100 rounded-lg text-orange-600"><Thermometer class="w-6 h-6" /></div>
                  <span class="text-2xl font-bold">48°C</span>
                </div>
                <h3 class="font-bold text-slate-800">Core Temp</h3>
                <div class="w-full bg-slate-200 h-1.5 rounded-full mt-3">
                  <div class="bg-orange-500 h-1.5 rounded-full" style="width: 48%"></div>
                </div>
              </div>
            </div>

            <div v-if="activeTab === 'ros2'" class="h-full flex flex-col items-center justify-center text-slate-400 py-20 border-2 border-dashed border-slate-100 rounded-3xl">
              <Layers class="w-16 h-16 mb-4 opacity-20" />
              <p class="font-medium">Waiting for ROS2 Node connection...</p>
              <p class="text-sm opacity-60">关节数据与 TF 变换信息将在此渲染</p>
            </div>

            <div v-if="activeTab === 'ssh'" class="h-full bg-[#0c0c0c] rounded-xl p-4 font-mono text-sm text-emerald-400 shadow-inner min-h-[400px]">
              <div class="flex items-center gap-2 mb-4 border-b border-white/10 pb-2">
                <span class="w-3 h-3 rounded-full bg-red-500/20 border border-red-500/50"></span>
                <span class="w-3 h-3 rounded-full bg-yellow-500/20 border border-yellow-500/50"></span>
                <span class="w-3 h-3 rounded-full bg-emerald-500/20 border border-emerald-500/50"></span>
                <span class="ml-2 text-white/40 text-xs tracking-widest">SSH REMOTE SESSION</span>
              </div>
              <p class="mb-1 text-white/60 underline decoration-emerald-500/30">Last login: Sat Dec 21 09:34:21 2024 from 192.168.1.12</p>
              <p class="mb-1"><span class="text-blue-400">root@robot-core</span>:<span class="text-purple-400">~</span>$ <span class="animate-pulse">_</span></p>
            </div>

          </div>
        </div>
      </main>
    </div>
  </div>
</template>

<style scoped>
/* 微交互动画 */
.animate-in {
  animation-duration: 0.4s;
  animation-fill-mode: both;
}

@keyframes slide-in-from-bottom-2 {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
</style>