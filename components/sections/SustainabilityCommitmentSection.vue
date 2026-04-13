<template>
  <section class="relative z-10 bg-white py-16 font-sans md:py-20 xl:py-24">
    <div class="mx-auto max-w-[1440px] px-5 sm:px-6 md:px-10 xl:px-16">
      <!-- Heading -->
      <div class="text-center">
        <h2 class="text-[36px] font-extrabold leading-none tracking-[-0.03em] sm:text-[48px] md:text-[64px] xl:text-[78px]">
          <span class="text-[#9d4f16]">Sustainability</span>
          <span class="text-[#1f9a50]"> &amp; Commitment</span>
        </h2>

        <p
          class="mx-auto mt-6 max-w-[1080px] text-[15px] leading-[1.55] text-[#6b6b6b] sm:text-[16px] md:text-[18px]"
        >
          Lorem ipsum dolor sit amet consectetur. Tempus elit ultricies est feugiat.
          Sem quisque massa nisi id. Adipiscing magna orci suspendisse cursus odio.
          Ornare id cursus vitae scelerisque risus quam porttitor sed eu.
        </p>
      </div>

      <!-- Content -->
      <div class="mt-12 grid items-center gap-10 lg:grid-cols-[420px_1fr] xl:mt-16 xl:grid-cols-[470px_1fr] xl:gap-16">
        <!-- Left: Mini carousel -->
        <div class="flex justify-center lg:justify-start">
          <div class="w-full max-w-[392px]">
            <div class="rounded-[18px] bg-[url(/images/1171277330.svg)] bg-cover bg-no-repeat p-5 sm:p-6">
              <div
                class="relative overflow-hidden rounded-[16px]"
                @mouseenter="pauseAutoSlide"
                @mouseleave="startAutoSlide"
              >
                <transition name="fade" mode="out-in">
                  <div :key="activeIndex" class="flex flex-col items-center">
                    <h3
                      class="mb-4 text-center text-[24px] font-bold leading-tight text-[#225a39] sm:text-[26px]"
                    >
                      {{ certificates[activeIndex].title }}
                    </h3>

                    <img
                      :src="certificates[activeIndex].image"
                      :alt="certificates[activeIndex].title"
                      class="h-[280px] w-auto max-w-full object-contain sm:h-[310px]"
                    />
                  </div>
                </transition>

                <!-- arrows -->
                <button
                  type="button"
                  class="absolute left-2 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-white/85 text-[#225a39] shadow-sm transition hover:bg-white"
                  @click="prevSlide"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke-width="2"
                    stroke="currentColor"
                    class="h-4 w-4"
                  >
                    <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 19.5 8.25 12l7.5-7.5" />
                  </svg>
                </button>

                <button
                  type="button"
                  class="absolute right-2 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-white/85 text-[#225a39] shadow-sm transition hover:bg-white"
                  @click="nextSlide"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke-width="2"
                    stroke="currentColor"
                    class="h-4 w-4"
                  >
                    <path stroke-linecap="round" stroke-linejoin="round" d="M8.25 4.5 15.75 12l-7.5 7.5" />
                  </svg>
                </button>
              </div>

              <!-- dots -->
              <div class="mt-5 flex items-center justify-center gap-2">
                <button
                  v-for="(_, index) in certificates"
                  :key="index"
                  type="button"
                  class="h-[10px] rounded-full transition-all duration-300"
                  :class="
                    activeIndex === index
                      ? 'w-7 bg-[#1f9a50]'
                      : 'w-[10px] bg-[#8fd7ab]'
                  "
                  @click="goToSlide(index)"
                />
              </div>
            </div>
          </div>
        </div>

        <!-- Right side -->
        <div class="grid gap-10 md:grid-cols-2 md:gap-8 xl:gap-12">
          <!-- License of -->
          <div class="flex flex-col items-center md:items-start">
            <h3 class="text-[28px] font-medium text-[#0a3b73] md:text-[32px]">
              License of :
            </h3>

            <div class="mt-8 flex min-h-[180px] w-full items-center justify-center md:justify-start">
              <img
                src="/images/commitment/image-12.png"
                alt="Sanyu Paint"
                class="h-auto w-full max-w-[280px] object-contain"
              />
            </div>
          </div>

          <!-- Sole Agent -->
          <div class="flex flex-col items-center md:items-start">
            <h3 class="text-[28px] font-medium text-[#0a3b73] md:text-[32px]">
              Sole Agent of :
            </h3>

            <div class="mt-6 flex w-full flex-col items-center gap-10 md:items-start">
              <img
                src="/images/commitment/image-14.png"
                alt="UBIS"
                class="h-auto w-full max-w-[210px] object-contain"
              />

              <img
                src="/images/commitment/image-13.png"
                alt="Dow"
                class="h-auto w-full max-w-[250px] object-contain"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'

interface CertificateItem {
  title: string
  image: string
}

const certificates: CertificateItem[] = [
  {
    title: 'ISO 9001\nCertification',
    image: '/images/commitment/image-7.png',
  },
  {
    title: 'ISO 14001\nCertification',
    image: '/images/commitment/image-7.png',
  },
  {
    title: 'ISO 45001\nCertification',
    image: '/images/commitment/image-7.png',
  },
  {
    title: 'Quality\nCommitment',
    image: '/images/commitment/image-7.png',
  },
]

const activeIndex = ref(0)
let intervalId: ReturnType<typeof setInterval> | null = null

const nextSlide = () => {
  activeIndex.value = (activeIndex.value + 1) % certificates.length
}

const prevSlide = () => {
  activeIndex.value =
    (activeIndex.value - 1 + certificates.length) % certificates.length
}

const goToSlide = (index: number) => {
  activeIndex.value = index
}

const startAutoSlide = () => {
  if (intervalId) clearInterval(intervalId)
  intervalId = setInterval(() => {
    nextSlide()
  }, 3500)
}

const pauseAutoSlide = () => {
  if (intervalId) {
    clearInterval(intervalId)
    intervalId = null
  }
}

onMounted(() => {
  startAutoSlide()
})

onBeforeUnmount(() => {
  pauseAutoSlide()
})
</script>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.25s ease, transform 0.25s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
  transform: translateY(6px);
}
</style>