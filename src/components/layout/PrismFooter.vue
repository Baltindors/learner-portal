<template>
  <footer class="bg-[#0b1f5e] text-white py-8 mt-auto">
    <div class="container mx-auto px-6 flex flex-col items-center text-center gap-4">
      <div class="flex items-center gap-3 select-none">
        <span class="text-2xl font-light tracking-wide lowercase">prism</span>
        <img :src="logoSrc" width="34" height="29" alt="" class="h-[29px] w-[34px]" />
        <span class="sr-only">PRISM</span>
      </div>

      <p class="text-xs">This activity was developed by PRISM. Support was provided by Gilead Sciences, Inc.</p>

      <nav aria-label="Legal" class="flex flex-wrap justify-center items-center text-[11px] font-bold uppercase tracking-wide">
        <a
          v-for="(link, index) in links"
          :key="link"
          href="#"
          class="px-3 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white rounded"
          :class="index > 0 ? 'border-l border-white/60' : ''"
        >{{ link }}</a>
      </nav>

      <p class="text-[11px] mt-2">&copy; 1997–2026 PRIME Implementation Science Mobilized</p>
    </div>
  </footer>
</template>

<script setup>
const logoSrc = `${import.meta.env.BASE_URL}prism/prism-icon.png`;
const links = [
  'Privacy Policy',
  'Terms of Use',
  'Accessibility Statement',
  'Privacy Preferences',
  'Do Not Sell My Personal Information'
];
</script>
