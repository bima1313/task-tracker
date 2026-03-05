<script setup lang="ts"></script>

<template>
  <aside class="w-1/5 bg-slate-600 pt-4 h-screen">
    <h1 class="text-black text-2xl tracking-wider font-bold pl-4">
      Task<span class="text-blue-400">Tracker</span>
    </h1>
    <div class="w-full mx-auto h-[2px] bg-slate-400 my-4"></div>
    <nav class="px-4">
      <RouterLink to="/dashboard" class="block text-md font-medium text-slate-50"
        >Dashboard</RouterLink
      >
      <RouterLink to="/projects" class="block text-md font-medium text-slate-50"
        >Project</RouterLink
      >
      <RouterLink to="/tasks" class="block text-md font-medium text-slate-50">Task</RouterLink>
    </nav>
    <div class="mt-auto pt-6 border-gray-700 space-y-4 px-4">
      <RouterLink
        to="/"
        class="flex items-center space-x-3 py-2 hover:text-blue-400 transition-colors text-md font-medium text-slate-50"
        >Keluar</RouterLink
      >
      <div class="w-full mx-auto h-[2px] bg-slate-400 my-4"></div>
      <div class="w-full flex">
        <div>
          <div class="w-10 h-10 bg-violet-500 rounded-full text-white text-2xl"></div>
        </div>
        <div class="w-full ml-4">
          <span class="text-slate-50 font-medium block">Admin Energeek</span>
          <span class="text-violet-500 block">Administrator</span>
        </div>
      </div>
    </div>
  </aside>
</template>
