<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'

type SlideItem = {
    title: string
    content: string[]
}

const slides: SlideItem[] = [
    {
        title: 'MISSION',
        content: [
            'MAINTAIN THE CONSISTENCY OF PRODUCT QUALITY, TIMELY DELIVERIES AND FASTER AFTER SALES SERVICE',
        ],
    },
    {
        title: 'VISION',
        content: [
            'To apply an integrated Quality Control Management System.',
            'To enhance Productivity and Efficiency.',
            'To continuously develop its Human Resources.',
            'To prevent Environmental Contaminations, Occupational Hazards and illnesses directly contributed by work.',
            'Comply with existing Rules and Regulations concerning Environment, Occupational Health and Safety.',
            'To undertake continuous improvements in terms of Quality Control System, Environment, Occupational Health and Safety.',
        ],
    },
]

const currentIndex = ref(0)
let intervalId: ReturnType<typeof setInterval> | null = null

const currentSlide = computed(() => slides[currentIndex.value])

const nextSlide = () => {
    currentIndex.value = (currentIndex.value + 1) % slides.length
}

onMounted(() => {
    intervalId = setInterval(() => {
        nextSlide()
    }, 10000) // ganti slide tiap 5 detik
})

onBeforeUnmount(() => {
    if (intervalId) clearInterval(intervalId)
})
</script>

<template>
    <section class="relative z-10 mt-20 px-6 md:px-20">
        <div
            class="min-h-[330px] rounded-2xl bg-[url('/images/0639532777.png')] bg-opacity-60 bg-cover bg-center md:h-[524px]">
            <div class="relative flex min-h-[330px] md:min-h-[524px] w-full py-10 flex-col items-center justify-center rounded-2xl bg-black/40">
                <Transition name="fade" mode="out-in">
                    <div :key="currentIndex" class="flex h-full w-full flex-col items-center justify-center">
                        <h1 class="mb-10 text-center font-sans text-4xl font-bold text-white md:absolute md:left-14 md:top-10 md:mb-0 md:text-6xl">
                            {{ currentSlide.title }}
                        </h1>

                        <div class="max-w-4xl px-8 md:px-10">
                            <div v-if="currentSlide.title === 'MISSION'" class="text-center font-sans text-xl font-semibold leading-relaxed text-white md:text-2xl">
                                {{ currentSlide.content[0] }}
                            </div>

                            <div v-else class="space-y-2 font-sans text-left text-base leading-relaxed text-white md:text-lg">
                                <div v-for="(item, idx) in currentSlide.content" :key="idx" class="flex items-center gap-2">
                                    <div class="w-5 h-5 border-2 border-blue300 flex items-center justify-center">
                                        <div class="w-3 h-3 bg-blue300"></div>
                                    </div>
                                    <div class="text-xl text-white md:text-2xl font-semibold">
                                        {{ item }}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </Transition>

                <!-- optional indicator -->
                <div class="absolute bottom-6 flex gap-2">
                    <button v-for="(_, index) in slides" :key="index"
                        class="h-2.5 w-2.5 rounded-full transition-all duration-300"
                        :class="index === currentIndex ? 'bg-white w-6' : 'bg-white/50'"
                        @click="currentIndex = index" />
                </div>
            </div>
        </div>
    </section>
</template>

<style scoped>
.fade-enter-active,
.fade-leave-active {
    transition: opacity 0.6s ease;
}

.fade-enter-from,
.fade-leave-to {
    opacity: 0;
}
</style>