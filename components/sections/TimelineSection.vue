<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'

type TimelineItem = {
    year: string
    title: string
    image: string
    description: string
}

const items: TimelineItem[] = [
    {
        year: '1970',
        title: 'Started in Bandung',
        image: '/images/timeline/slide-1.png',
        description: "PT. Inkote Indonesia is a 100% Indonesian owned company established in 1970. Its humble beginnnings started in Bandung, West Java as a Metal Coatings and Metal Printing Inks producer carrying the Royal Guard trademark. The operations in Bandung lasted for a decade."
    },
    {
        year: '1980',
        title: 'Expanding Operations',
        image: '/images/timeline/slide-2.png',
        description: "As the demand of its products were mainly located in greater Jakarta area, in 1980, it transferred its manufacturing facilities in Bekasi, eastern suburbs of Jakarta, to be able to service its customers nees closely. This was in consonance with the company's objectives for its next decade of operations - expansion of its manufacturing operations and internationalization. The facility included a modern Research and Development laboratories and the development of new product lines. It has been the pride of PT. Inkote Indonesia to be the market leader for its Metal Coating products for over thirty five years. Inkote operations expanded its product line to include Industrial Coatings, Water Based Flexographic Inks, Rotogravure Inks, Offset Inks and Screen Inks."
    },
    {
        year: '1990s',
        title: 'Working with World Class Principals',
        image: '/images/timeline/slide-3.png',
        description: "In the early 90's, PT. INkote Indonesia established PT. Perdana Inkote Chemindo to serve the increasing various industry needs by working with world class principlas in distributing its products in Inonesia. Inkote is the exclusive agent & distributor of DOW Chemicals Adhesives & Specialty Chemicals (previously Morton) for the Flexible Packaging Industry, as well as UBIS for its sealing compounds. In the mid 90's, Inkote has further focused to improved its products on Coil Coatings, Waterbased Flexo Inks as weel as for the Wood Finishing Systems considering the local market demand which indicated on the upsurge. 1993 Coil Coating Division was established coorperated with Beckers International Sweden. For the Woor Coatings products, Inkote cooperated with Sanyu Paints Co. Ltd. Japan under a Technical License Agreement as well.",
    },
    {
        year: 'Present',
        title: 'FullFill the Market Demond',
        image: '/images/timeline/slide-4.png',
        description: "In the recent years, Inkote has added Plastic Coatings in its product line division. Inkote is continuously focusing its management efforts to further enhance its Research & Development capabilities, the development of new products, and to ensure that quality products can be made available to customers at all times. PT. Inkote Indonesia has likewise prepared itself for the export market. Further to this, it continues to develop its human resoursces to be more responsive to the increasing need for flexibility in the industry we serve. Finally, Inkote continues to explore possibilities for cooperation with established companies abroud for local representations and for future joint ventures."
    },
]

const scrollEl = ref<HTMLDivElement | null>(null)
const trackEl = ref<HTMLDivElement | null>(null)
const dotRefs = ref<HTMLElement[]>([])

const trackStart = ref(0)
const fillWidth = ref(0)
const trackMaxWidth = ref(0)

const setDotRef = (el: HTMLElement | null, index: number) => {
    if (!el) return
    dotRefs.value[index] = el
}

const recalcTimeline = () => {
    const scroll = scrollEl.value
    const track = trackEl.value
    const firstDot = dotRefs.value[0]
    const lastDot = dotRefs.value[dotRefs.value.length - 1]

    if (!scroll || !track || !firstDot || !lastDot) return

    const trackRect = track.getBoundingClientRect()

    const firstCenter =
        firstDot.getBoundingClientRect().left - trackRect.left + firstDot.offsetWidth / 2

    const lastCenter =
        lastDot.getBoundingClientRect().left - trackRect.left + lastDot.offsetWidth / 2

    trackStart.value = firstCenter
    trackMaxWidth.value = Math.max(lastCenter - firstCenter, 0)

    const maxScroll = scroll.scrollWidth - scroll.clientWidth
    const progress = maxScroll <= 0 ? 0 : scroll.scrollLeft / maxScroll

    fillWidth.value = trackMaxWidth.value * progress
}

const trackFillStyle = computed(() => ({
    left: `${trackStart.value}px`,
    width: `${fillWidth.value}px`,
}))

onMounted(() => {
    recalcTimeline()

    const el = scrollEl.value
    if (el) {
        el.addEventListener('scroll', recalcTimeline, { passive: true })
    }

    window.addEventListener('resize', recalcTimeline)
})

onBeforeUnmount(() => {
    const el = scrollEl.value
    if (el) {
        el.removeEventListener('scroll', recalcTimeline)
    }

    window.removeEventListener('resize', recalcTimeline)
})
</script>

<template>
    <section class="py-10 md:py-20 font-sans bg-white z-10 relative mt-20">
        <div class="mx-auto max-w-[1600px]">
            <div class="px-8 md:px-14">
                <h2 class="text-[42px] font-extrabold leading-none md:text-[72px] uppercase tracking-[-0.02em]">
                    <span class="text-[#9f4b10]">ABOUT</span>
                    <span class="ml-3 text-[#003b70]">INKOTE</span>
                </h2>
            </div>

            <div class="relative mt-16 md:mt-24">
                <div ref="trackEl" class="pointer-events-none absolute left-0 right-0 top-[17rem] z-0 h-[2px]">
                    <div class="absolute inset-y-0 left-0 right-0 bg-transparent"></div>
                    <div class="absolute top-0 h-[2px] bg-[#c7845b] transition-[width] duration-75" :style="trackFillStyle"></div>
                </div>

                <div ref="scrollEl" class="overflow-x-auto scroll-smooth pl-[2rem] pr-10 md:pl-[35rem] [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
                    <div class="flex min-w-max gap-[170px] pr-[180px]">
                        <article v-for="(item, index) in items" :key="`${item.year}-${index}`" class="w-[450px] shrink-0">
                            <div class="flex flex-col items-center">
                                <img :src="item.image" :alt="item.title" class="h-[235px] w-[350px] rounded-[16px] object-cover" />

                                <div class="mt-[26px] flex w-full justify-center">
                                    <div :ref="(el) => setDotRef(el as HTMLElement | null, index)" class="h-[22px] w-[22px] rounded-full bg-[#003b70] relative z-10"></div>
                                </div>

                                <div class="mt-8 inline-flex h-10 max-w-24 items-center justify-center rounded-full bg-blue300 px-8 text-lg font-medium leading-none text-white">
                                    {{ item.year }}
                                </div>

                                <h3 class="mt-5 text-center font-semibold text-lg leading-tight text-primary">
                                    {{ item.title }}
                                </h3>

                                <p class="mt-4 w-full whitespace-pre-line text-left leading-[1.4] text-black300">
                                    {{ item.description }}
                                </p>
                            </div>
                        </article>
                    </div>
                </div>
            </div>
        </div>
    </section>
</template>