<script setup lang="ts">
definePageMeta({
  layout: 'auth',
  middleware: ['guest'],
})

const { resetPassword } = useAuth()
const { errors, rules, validateForm, clearErrors } = useFormValidation()

const email = ref('')
const sent = ref(false)
const serverError = ref('')
const loading = ref(false)

async function handleSubmit(): Promise<void> {
  clearErrors()
  serverError.value = ''
  const ok = validateForm({
    email: { value: email.value, rules: [rules.required('E-posta'), rules.email()] },
  })
  if (!ok) return

  loading.value = true
  try {
    const res = await resetPassword(email.value)
    if (!res.ok) {
      serverError.value = res.error || 'Sıfırlama e-postası gönderilemedi.'
      return
    }
    sent.value = true
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <div>
    <h1 class="mb-2 text-xl font-black uppercase tracking-tight">Şifre Sıfırlama</h1>
    <p class="mb-6 text-xs text-neutral-600">
      Kayıtlı e-posta adresinizi girin, şifre sıfırlama bağlantısını gönderelim.
    </p>
    <form class="space-y-4" @submit.prevent="handleSubmit">
      <MoleculeFormField id="fp-email" label="E-posta" :error="errors.email" required>
        <template #default="{ hasError }">
          <AtomInput id="fp-email" v-model="email" type="email" :has-error="hasError" />
        </template>
      </MoleculeFormField>
      <p v-if="serverError" class="text-xs font-medium text-red-700">{{ serverError }}</p>
      <p v-if="sent" class="text-xs font-semibold text-emerald-700">
        Sıfırlama bağlantısı e-posta adresinize gönderildi.
      </p>
      <AtomButton type="submit" variant="primary" full-width :loading="loading">
        Bağlantı Gönder
      </AtomButton>
    </form>
    <p class="mt-5 text-center text-xs text-neutral-600">
      <NuxtLink to="/login" class="underline">Giriş sayfasına dön</NuxtLink>
    </p>
  </div>
</template>
