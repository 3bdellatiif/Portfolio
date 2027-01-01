<script setup lang="ts">
import type { ContactResult } from '~/types/portfolio'
const form = reactive({ name: '', email: '', message: '' })
const result = ref<ContactResult | null>(null)
const busy = ref(false)
async function submit() {
  busy.value = true
  result.value = null
  try {
    const res = await $fetch<ContactResult>('/api/contact', { method: 'POST', body: form, ignoreResponseError: true })
    // a crash (500) returns Nuxt's error body, which has no `errors` list
    result.value = res.ok || Array.isArray(res.errors) ? res : { ok: false, errors: ['Could not send your message. Please try again later.'] }
    if (res.ok) Object.assign(form, { name: '', email: '', message: '' })
  }
  catch { result.value = { ok: false, errors: ['Could not reach the server. Try again.'] } }
  finally { busy.value = false }
}
</script>
<template>
  <form class="block-panel grid gap-4 p-5" @submit.prevent="submit">
    <label>Name<input v-model="form.name" class="field" required minlength="2" maxlength="80" autocomplete="name"></label>
    <label>Email<input v-model="form.email" class="field" type="email" required autocomplete="email"></label>
    <label>Message<textarea v-model="form.message" class="field min-h-32" required minlength="10" maxlength="2000" /></label>
    <button class="btn btn-primary justify-self-start" :disabled="busy">{{ busy ? 'Sending…' : 'Send message' }}</button>
    <div aria-live="polite">
      <p v-if="result?.ok" class="text-sm">Your message was sent. Thank you!</p>
      <p v-for="e in result && !result.ok ? result.errors : []" :key="e" class="text-sm text-muted">{{ e }}</p>
    </div>
  </form>
</template>