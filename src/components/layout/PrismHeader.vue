<template>
  <header class="bg-[#0b1f5e] text-white sticky top-0 z-50 shadow-md">
    <div class="container mx-auto px-6 h-16 flex items-center justify-between">
      <div class="flex items-center gap-3 select-none">
        <span class="text-2xl font-light tracking-wide lowercase">prism</span>
        <img :src="logoSrc" width="34" height="29" alt="" class="h-[29px] w-[34px]" />
        <span class="sr-only">PRISM</span>
      </div>

      <UserAvatarMenu
        button-class="w-9 h-9 rounded-full bg-white/15 text-white flex items-center justify-center font-bold text-xs hover:bg-white/25 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#0b1f5e]"
      />
    </div>
  </header>
</template>

<script setup>
import UserAvatarMenu from './UserAvatarMenu.vue';

const logoSrc = `${import.meta.env.BASE_URL}prism/prism-icon.png`;
</script>
