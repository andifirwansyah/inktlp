<!-- <script setup lang="ts">
const { get } = useApi()

const { data: testimonials } = await useAsyncData('testimonials', () =>
  get<Array<{ id: number; name: string; message: string }>>('/testimonials')
)
</script>

<template>
  <section id="testimonials" class="mx-auto max-w-7xl px-6 py-20">
    <div class="mb-10">
      <h3 class="text-3xl font-bold">Testimonials</h3>
      <p class="mt-2 text-gray-600">Apa kata mereka.</p>
    </div>

    <div class="grid gap-6 md:grid-cols-3">
      <div
        v-for="item in testimonials || []"
        :key="item.id"
        class="rounded-2xl border p-6"
      >
        <h4 class="font-semibold">{{ item.name }}</h4>
        <p class="mt-2 text-gray-600">{{ item.message }}</p>
      </div>
    </div>
  </section>
</template> -->