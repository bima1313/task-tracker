<script setup lang="ts">
// Component card dan table task seharusnya dapat reusable waktu belum sempat selesai jadinya hardcode
</script>

<template>
  <h2 class="text-4xl font-bold">Dashboard</h2>
  <h3 class="text-2xl text-slate-500 my-4">Selamat datang</h3>
  <div class="w-full flex justify-between gap-2 mb-4">
    <div class="w-full bg-white px-6 py-10 rounded-2xl">
      <h4 class="text-xl text-slate-800 pb-2">Project active</h4>
      <span class="text-2xl font-bold">8</span>
    </div>
    <div class="w-full bg-white px-6 py-10 rounded-2xl">
      <h4 class="text-xl text-slate-800 pb-2">Task yang belum selesai</h4>
      <span class="text-2xl font-bold">44</span>
    </div>
  </div>
  <div class="w-full bg-white p-5 rounded-2xl">
    <h4 class="font-bold text-lg">Task Mendekati Due Date</h4>
    <div class="w-full mx-auto h-[2px] bg-slate-400 my-4"></div>
    <div class="w-full flex items-center justify-between">
      <div class="w-full flex items-center">
        <div class="w-4 h-4 rounded-full bg-red-500"></div>
        <div class="w-full ml-4">
          <h5 class="text-lg font-bold">Integrasi Payment Gateaway</h5>
          <span class="text-slate-700">Website E-Commerce</span>
        </div>
      </div>
      <span class="text-red-500 font-bold">2 hari yang lalu</span>
    </div>
    <div class="w-full flex items-center justify-between mt-2">
      <div class="w-full flex items-center">
        <div class="w-4 h-4 rounded-full bg-orange-500"></div>
        <div class="w-full ml-4">
          <h5 class="text-lg font-bold">Bux Fix Login Mobile</h5>
          <span class="text-slate-700">Aplikasi Mobile</span>
        </div>
      </div>
      <span class="text-orange-500 font-bold">Besok</span>
    </div>
    <div class="w-full flex items-center justify-between mt-2">
      <div class="w-full flex items-center">
        <div class="w-4 h-4 rounded-full bg-blue-500"></div>
        <div class="w-full ml-4">
          <h5 class="text-lg font-bold">Dokumentasi API v2</h5>
          <span class="text-slate-700">Backend Service</span>
        </div>
      </div>
      <span class="text-slate-500 font-bold">10 Mar 2025</span>
    </div>
  </div>
</template>
