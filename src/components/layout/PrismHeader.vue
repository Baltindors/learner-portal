<template>
  <header class="bg-white border-b border-slate-200 sticky top-0 z-50 shadow-sm">
    <div class="container mx-auto px-6 h-16 flex items-center justify-between">
      <div class="flex items-center gap-3">
        <span class="w-9 h-9 rounded-lg bg-gradient-to-br from-teal-600 to-[#065184] flex items-center justify-center text-white font-black text-sm" aria-hidden="true">P</span>
        <div class="leading-tight">
          <div class="font-extrabold text-lg tracking-tight text-slate-800">PRISM</div>
          <div class="text-[11px] font-semibold uppercase tracking-widest text-teal-700">Healthcare Improvement</div>
        </div>
      </div>

      <router-link
        :to="{ name: 'learner-profile' }"
        class="w-9 h-9 rounded-full bg-teal-600 text-white flex items-center justify-center font-bold text-xs hover:opacity-90 transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 focus-visible:ring-offset-2"
        aria-label="Learner Profile"
        title="Learner Profile"
      >LS</router-link>
    </div>
  </header>
</template>
