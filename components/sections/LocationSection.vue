<template>
  <section class="bg-blue50 py-14 md:py-16 z-10 relative font-sans">
    <div class="mx-auto max-w-[1280px] px-6 md:px-10">
      <!-- Heading -->
      <div class="text-center">
        <h2 class="text-[42px] font-extrabold leading-none md:text-[72px]">
          <span class="text-[#a24d12]">OUR</span>
          <span class="text-[#0b3b73]"> LOCATIONS</span>
        </h2>

        <p class="mx-auto mt-5 max-w-[1040px] text-[14px] leading-[1.5] text-[#6f7781] md:text-[17px]">
          With over 55 years of experience since 1970, PT Inkote Indonesia ensures
          reliable service through a strategic network spanning Bekasi, Surabaya,
          Semarang, and Medan. Our nationwide presence guarantees faster after-sales
          support and consistent delivery of high-quality coating solutions to our
          partners across Indonesia.
        </p>
      </div>

      <!-- Content -->
      <div class="mt-12 grid items-center gap-10 lg:grid-cols-[1fr_1.35fr]">
        <!-- Left map -->
        <div class="flex justify-center lg:justify-start">
          <img
            src="/images/location-57374.gif"
            alt="Indonesia Map"
            class="w-full max-w-[520px] object-contain opacity-95"
          />
        </div>

        <!-- Right accordion -->
        <div class="border-t border-[#9fb8d3]">
          <div class="flex h-[380px] w-full overflow-hidden">
            <div
              v-for="location in locations"
              :key="location.key"
              class="group relative flex h-full border-r border-[#9fb8d3] transition-all duration-500 ease-in-out"
              :class="activeKey === location.key ? 'w-[480px]' : 'w-[78px]'"
              @mouseenter="setActive(location.key)"
              @click="setActive(location.key)"
            >
              <!-- Vertical label -->
              <div
                class="relative flex h-full w-[78px] shrink-0 items-end justify-center"
                :class="activeKey === location.key ? 'bg-transparent' : 'bg-transparent hover:bg-[#dde6ef]'"
              >
                <span
                  class="vertical-city mb-5 text-[24px] font-semibold tracking-[0.02em] md:text-[28px]"
                  :class="activeKey === location.key ? 'text-[#2d6ca3]' : 'text-[#5f8bb6]'"
                >
                  {{ location.label }}
                </span>
              </div>

              <!-- Expanded content -->
              <transition name="content-fade">
                <div
                  v-if="activeKey === location.key"
                  class="min-w-0 flex-1 px-7 py-5 md:px-8"
                >
                  <h3 class="text-[24px] font-semibold text-[#0b3b73] md:text-[28px]">
                    {{ location.title }}
                  </h3>

                  <div class="mt-3 space-y-1 text-[18px] font-semibold leading-[1.45] text-[#1d1d1d] md:text-[20px]">
                    <p v-for="(line, index) in location.addressLines" :key="index">
                      {{ line }}
                    </p>
                  </div>

                  <div class="mt-3 space-y-3">
                    <div
                      v-for="(contact, index) in location.contacts"
                      :key="index"
                      class="flex items-start gap-3"
                    >
                      <div class="mt-[2px] w-5 shrink-0 text-[#0b4a84]">
                        <svg
                          v-if="contact.type === 'phone'"
                          xmlns="http://www.w3.org/2000/svg"
                          viewBox="0 0 24 24"
                          fill="currentColor"
                          class="h-5 w-5"
                        >
                          <path
                            d="M6.62 10.79a15.466 15.466 0 006.59 6.59l2.2-2.2a1 1 0 011.01-.24c1.12.37 2.33.56 3.58.56a1 1 0 011 1V20a1 1 0 01-1 1C10.3 21 3 13.7 3 4a1 1 0 011-1h3.5a1 1 0 011 1c0 1.25.19 2.46.56 3.58a1 1 0 01-.24 1.01l-2.2 2.2z"
                          />
                        </svg>

                        <svg
                          v-else-if="contact.type === 'fax'"
                          xmlns="http://www.w3.org/2000/svg"
                          viewBox="0 0 24 24"
                          fill="currentColor"
                          class="h-5 w-5"
                        >
                          <path
                            d="M7 3h10v4H7V3zm11 6H6a3 3 0 00-3 3v6h4v3h10v-3h4v-6a3 3 0 00-3-3zm-3 10H9v-6h6v6zm3-3a1.5 1.5 0 110-3 1.5 1.5 0 010 3z"
                          />
                        </svg>

                        <svg
                          v-else-if="contact.type === 'email'"
                          xmlns="http://www.w3.org/2000/svg"
                          viewBox="0 0 24 24"
                          fill="currentColor"
                          class="h-5 w-5"
                        >
                          <path
                            d="M3 5a2 2 0 012-2h14a2 2 0 012 2v.4l-9 6.3-9-6.3V5zm0 2.84V19a2 2 0 002 2h14a2 2 0 002-2V7.84l-8.43 5.9a1 1 0 01-1.14 0L3 7.84z"
                          />
                        </svg>

                        <svg
                          v-else
                          xmlns="http://www.w3.org/2000/svg"
                          viewBox="0 0 24 24"
                          fill="currentColor"
                          class="h-5 w-5"
                        >
                          <path
                            d="M12 2a10 10 0 100 20 10 10 0 000-20zm6.93 9h-3.05a15.65 15.65 0 00-1.38-5.03A8.03 8.03 0 0118.93 11zM12 4.07c.8 1.05 1.83 3.08 2.33 6.93H9.67C10.17 7.15 11.2 5.12 12 4.07zM4.07 13h3.05c.2 1.79.68 3.53 1.38 5.03A8.03 8.03 0 014.07 13zm3.05-2H4.07a8.03 8.03 0 014.43-5.03A15.65 15.65 0 007.12 11zM12 19.93c-.8-1.05-1.83-3.08-2.33-6.93h4.66c-.5 3.85-1.53 5.88-2.33 6.93zM15.88 13h3.05a8.03 8.03 0 01-4.43 5.03c.7-1.5 1.18-3.24 1.38-5.03z"
                          />
                        </svg>
                      </div>

                      <div class="text-[15px] font-semibold leading-snug text-[#1a1a1a] md:text-[16px]">
                        <a
                          v-if="contact.href"
                          :href="contact.href"
                          target="_blank"
                          rel="noopener noreferrer"
                          class="hover:text-[#0b3b73]"
                        >
                          {{ contact.value }}
                        </a>
                        <span v-else>{{ contact.value }}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </transition>
            </div>
          </div>
        </div>
      </div>

      <!-- Mobile fallback -->
      <div class="mt-10 space-y-3 lg:hidden">
        <div
          v-for="location in locations"
          :key="`mobile-${location.key}`"
          class="overflow-hidden rounded-none border border-[#9fb8d3] bg-transparent"
        >
          <button
            type="button"
            class="flex w-full items-center justify-between px-4 py-4 text-left"
            @click="toggleMobile(location.key)"
          >
            <span class="text-[18px] font-semibold text-[#2d6ca3]">
              {{ location.label }}
            </span>
            <span class="text-[#2d6ca3]">
              {{ mobileOpenKey === location.key ? '−' : '+' }}
            </span>
          </button>

          <div
            v-if="mobileOpenKey === location.key"
            class="border-t border-[#9fb8d3] px-4 py-5"
          >
            <h3 class="text-[20px] font-semibold text-[#0b3b73]">
              {{ location.title }}
            </h3>

            <div class="mt-4 space-y-1 text-[16px] font-semibold leading-[1.45] text-[#1d1d1d]">
              <p v-for="(line, index) in location.addressLines" :key="index">
                {{ line }}
              </p>
            </div>

            <div class="mt-5 space-y-3">
              <div
                v-for="(contact, index) in location.contacts"
                :key="index"
                class="flex items-start gap-3"
              >
                <div class="mt-[2px] w-5 shrink-0 text-[#0b4a84]">
                  <svg
                    v-if="contact.type === 'phone'"
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    class="h-5 w-5"
                  >
                    <path
                      d="M6.62 10.79a15.466 15.466 0 006.59 6.59l2.2-2.2a1 1 0 011.01-.24c1.12.37 2.33.56 3.58.56a1 1 0 011 1V20a1 1 0 01-1 1C10.3 21 3 13.7 3 4a1 1 0 011-1h3.5a1 1 0 011 1c0 1.25.19 2.46.56 3.58a1 1 0 01-.24 1.01l-2.2 2.2z"
                    />
                  </svg>

                  <svg
                    v-else-if="contact.type === 'fax'"
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    class="h-5 w-5"
                  >
                    <path
                      d="M7 3h10v4H7V3zm11 6H6a3 3 0 00-3 3v6h4v3h10v-3h4v-6a3 3 0 00-3-3zm-3 10H9v-6h6v6zm3-3a1.5 1.5 0 110-3 1.5 1.5 0 010 3z"
                    />
                  </svg>

                  <svg
                    v-else-if="contact.type === 'email'"
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    class="h-5 w-5"
                  >
                    <path
                      d="M3 5a2 2 0 012-2h14a2 2 0 012 2v.4l-9 6.3-9-6.3V5zm0 2.84V19a2 2 0 002 2h14a2 2 0 002-2V7.84l-8.43 5.9a1 1 0 01-1.14 0L3 7.84z"
                    />
                  </svg>

                  <svg
                    v-else
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    class="h-5 w-5"
                  >
                    <path
                      d="M12 2a10 10 0 100 20 10 10 0 000-20zm6.93 9h-3.05a15.65 15.65 0 00-1.38-5.03A8.03 8.03 0 0118.93 11zM12 4.07c.8 1.05 1.83 3.08 2.33 6.93H9.67C10.17 7.15 11.2 5.12 12 4.07zM4.07 13h3.05c.2 1.79.68 3.53 1.38 5.03A8.03 8.03 0 014.07 13zm3.05-2H4.07a8.03 8.03 0 014.43-5.03A15.65 15.65 0 007.12 11zM12 19.93c-.8-1.05-1.83-3.08-2.33-6.93h4.66c-.5 3.85-1.53 5.88-2.33 6.93zM15.88 13h3.05a8.03 8.03 0 01-4.43 5.03c.7-1.5 1.18-3.24 1.38-5.03z"
                    />
                  </svg>
                </div>

                <div class="text-[14px] font-semibold leading-snug text-[#1a1a1a]">
                  <a
                    v-if="contact.href"
                    :href="contact.href"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="hover:text-[#0b3b73]"
                  >
                    {{ contact.value }}
                  </a>
                  <span v-else>{{ contact.value }}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
interface ContactItem {
  type: 'phone' | 'fax' | 'email' | 'web'
  value: string
  href?: string
}

interface LocationItem {
  key: string
  label: string
  title: string
  addressLines: string[]
  contacts: ContactItem[]
}

const locations: LocationItem[] = [
  {
    key: 'jakarta',
    label: 'JAKARTA',
    title: 'Head Office',
    addressLines: [
      'Jalan Raya Bekasi KM 28.5',
      'Kotabaru, Bekasi 17133',
      'Jawa Barat - INDONESIA',
    ],
    contacts: [
      { type: 'phone', value: '+62 21 8841721', href: 'tel:+62218841721' },
      { type: 'fax', value: '+62 21 8842293' },
      { type: 'phone', value: '+62 21 8866544', href: 'tel:+62218866544' },
      { type: 'email', value: 'marketing@inkote.co.id', href: 'mailto:marketing@inkote.co.id' },
      { type: 'web', value: 'www.inkote.co.id', href: 'https://www.inkote.co.id' },
    ],
  },
  {
    key: 'semarang',
    label: 'SEMARANG',
    title: 'Semarang Office',
    addressLines: [
      'Jl. Semarang No. 12',
      'Semarang 50100',
      'Jawa Tengah - INDONESIA',
    ],
    contacts: [
      { type: 'phone', value: '+62 24 1234567', href: 'tel:+62241234567' },
      { type: 'fax', value: '+62 24 7654321' },
      { type: 'email', value: 'semarang@inkote.co.id', href: 'mailto:semarang@inkote.co.id' },
      { type: 'web', value: 'www.inkote.co.id', href: 'https://www.inkote.co.id' },
    ],
  },
  {
    key: 'surabaya',
    label: 'SURABAYA',
    title: 'Surabaya Office',
    addressLines: [
      'Jl. Surabaya No. 88',
      'Surabaya 60123',
      'Jawa Timur - INDONESIA',
    ],
    contacts: [
      { type: 'phone', value: '+62 31 1234567', href: 'tel:+62311234567' },
      { type: 'fax', value: '+62 31 7654321' },
      { type: 'email', value: 'surabaya@inkote.co.id', href: 'mailto:surabaya@inkote.co.id' },
      { type: 'web', value: 'www.inkote.co.id', href: 'https://www.inkote.co.id' },
    ],
  },
  {
    key: 'medan',
    label: 'MEDAN',
    title: 'Medan Office',
    addressLines: [
      'Jl. Medan No. 25',
      'Medan 20111',
      'Sumatera Utara - INDONESIA',
    ],
    contacts: [
      { type: 'phone', value: '+62 61 1234567', href: 'tel:+62611234567' },
      { type: 'fax', value: '+62 61 7654321' },
      { type: 'email', value: 'medan@inkote.co.id', href: 'mailto:medan@inkote.co.id' },
      { type: 'web', value: 'www.inkote.co.id', href: 'https://www.inkote.co.id' },
    ],
  },
]

const activeKey = ref('jakarta')
const mobileOpenKey = ref('jakarta')

const setActive = (key: string) => {
  activeKey.value = key
}

const toggleMobile = (key: string) => {
  mobileOpenKey.value = mobileOpenKey.value === key ? '' : key
}
</script>

<style scoped>
.vertical-city {
  writing-mode: vertical-rl;
  transform: rotate(180deg);
  white-space: nowrap;
  line-height: 1;
}

.content-fade-enter-active,
.content-fade-leave-active {
  transition: opacity 0.2s ease, transform 0.2s ease;
}

.content-fade-enter-from,
.content-fade-leave-to {
  opacity: 0;
  transform: translateX(10px);
}

@media (max-width: 1023px) {
  .border-t > .flex {
    display: none;
  }
}
</style>