<template>
  <div
    class="group relative w-full overflow-hidden bg-[#f3f3f3] font-sans"
    :class="heightClass"
  >
    <img
      :src="image"
      :alt="title"
      class="h-full w-full object-cover transition duration-300 group-hover:scale-[1.03]"
    />

    <div class="absolute inset-0 bg-black/0 transition duration-300 group-hover:bg-black/10" />

    <div
      class="pointer-events-none absolute inset-x-0 bottom-0 translate-y-full bg-white/95 px-3 py-2 text-center text-[14px] font-medium leading-tight text-[#205b96] transition duration-300 group-hover:translate-y-0 sm:px-4 sm:py-3 sm:text-[16px] md:text-[18px]"
    >
      {{ title }}
    </div>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  title: string
  image: string
  heightClass: string
}>()
</script>