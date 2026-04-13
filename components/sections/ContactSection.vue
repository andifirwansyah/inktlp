<!-- <script setup lang="ts">
const { post } = useApi()

const form = reactive({
  name: '',
  email: '',
  message: '',
})

const loading = ref(false)
const success = ref('')

const submitForm = async () => {
  loading.value = true
  success.value = ''

  try {
    await post('/contact', form)
    success.value = 'Pesan berhasil dikirim'
    form.name = ''
    form.email = ''
    form.message = ''
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <section id="contact" class="mx-auto max-w-3xl px-6 py-20">
    <div class="mb-10 text-center">
      <h3 class="text-3xl font-bold">Contact Us</h3>
      <p class="mt-2 text-gray-600">Hubungi kami lewat form berikut.</p>
    </div>

    <form class="space-y-4" @submit.prevent="submitForm">
      <input
        v-model="form.name"
        type="text"
        placeholder="Nama"
        class="w-full rounded-lg border px-4 py-3 outline-none"
      />
      <input
        v-model="form.email"
        type="email"
        placeholder="Email"
        class="w-full rounded-lg border px-4 py-3 outline-none"
      />
      <textarea
        v-model="form.message"
        placeholder="Pesan"
        rows="5"
        class="w-full rounded-lg border px-4 py-3 outline-none"
      />

      <button
        type="submit"
        :disabled="loading"
        class="rounded-lg bg-black px-5 py-3 text-white disabled:opacity-50"
      >
        {{ loading ? 'Mengirim...' : 'Kirim' }}
      </button>

      <p v-if="success" class="text-sm text-green-600">
        {{ success }}
      </p>
    </form>
  </section>
</template> -->