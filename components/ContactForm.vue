<script setup lang="ts">
import type { ContactResult } from '~/types/portfolio'
const form = reactive({ name: '', email: '', message: '' })
const result = ref<ContactResult | null>(null)
const busy = ref(false)
async function submit() {
  busy.value = true
  try { result.value = await $fetch<ContactResult>('/api/contact', { method: 'POST', body: form, ignoreResponseError: true }) }
  catch { result.value = { ok: false, errors: ['Could not reach the server. Try again.'] } }
  finally { busy.value = false }
}
</script>
<template>
  <form class="grid gap-4" @submit.prevent="submit">
    <label>Name<input v-model="form.name" class="field" required autocomplete="name"></label>
    <label>Email<input v-model="form.email" class="field" type="email" required autocomplete="email"></label>
    <label>Message<textarea v-model="form.message" class="field min-h-32" required minlength="10" /></label>
    <button class="btn btn-primary justify-self-start" :disabled="busy">Write the email</button>
    <div aria-live="polite">
      <a v-if="result?.ok" class="btn" :href="result.mailto">Open email app</a>
      <p v-for="e in result && !result.ok ? result.errors : []" :key="e" class="text-sm text-muted">{{ e }}</p>
    </div>
  </form>
</template>