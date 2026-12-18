<script setup lang="ts">
definePageMeta({
  layout: 'auth',
  middleware: ['guest'],
})

const { register, loginWithGoogle, loading } = useAuth()
const { errors, rules, validateForm, clearErrors } = useFormValidation()

const displayName = ref('')
const phone = ref('')
const email = ref('')
const password = ref('')
const confirmPassword = ref('')
const serverError = ref('')

async function handleSubmit(): Promise<void> {
  clearErrors()
  serverError.value = ''
  const ok = validateForm({
    displayName: { value: displayName.value, rules: [rules.required('Ad Soyad')] },
    email: { value: email.value, rules: [rules.required('E-posta'), rules.email()] },
    password: { value: password.value, rules: [rules.required('Şifre'), rules.minLength(6, 'Şifre')] },
    confirmPassword: {
      value: confirmPassword.value,
      rules: [rules.required('Şifre tekrarı'), rules.matches(() => password.value, 'Şifreler eşleşmiyor.')],
    },
  })
  if (!ok) return

  const res = await register(displayName.value, email.value, password.value, phone.value)
  if (!res.ok) {
    serverError.value = res.error || 'Kayıt oluşturulamadı.'
    return
  }
  await navigateTo('/account/profile')
}

async function handleGoogleRegister(): Promise<void> {
  serverError.value = ''
  const res = await loginWithGoogle()
  if (!res.ok) {
    serverError.value = res.error || 'Google ile devam edilemedi.'
    return
  }
  await navigateTo('/account/profile')
}
</script>

<template>
  <div>
    <h1 class="mb-6 text-xl font-black uppercase tracking-tight">Hesap Oluştur</h1>
    <form class="space-y-4" @submit.prevent="handleSubmit">
      <MoleculeFormField id="reg-name" label="Ad Soyad" :error="errors.displayName" required>
        <template #default="{ hasError }">
          <AtomInput id="reg-name" v-model="displayName" :has-error="hasError" />
        </template>
      </MoleculeFormField>
      <MoleculeFormField id="reg-phone" label="Telefon (İsteğe bağlı)">
        <AtomInput id="reg-phone" v-model="phone" type="tel" placeholder="05XX XXX XX XX" />
      </MoleculeFormField>
      <MoleculeFormField id="reg-email" label="E-posta" :error="errors.email" required>
        <template #default="{ hasError }">
          <AtomInput id="reg-email" v-model="email" type="email" autocomplete="email" :has-error="hasError" />
        </template>
      </MoleculeFormField>
      <MoleculeFormField id="reg-pass" label="Şifre" :error="errors.password" required>
        <template #default="{ hasError }">
          <AtomInput id="reg-pass" v-model="password" type="password" autocomplete="new-password" :has-error="hasError" />
        </template>
      </MoleculeFormField>
      <MoleculeFormField id="reg-confirm" label="Şifre Tekrar" :error="errors.confirmPassword" required>
        <template #default="{ hasError }">
          <AtomInput id="reg-confirm" v-model="confirmPassword" type="password" autocomplete="new-password" :has-error="hasError" />
        </template>
      </MoleculeFormField>
      <p v-if="serverError" class="text-xs font-medium text-red-700" role="alert">{{ serverError }}</p>
      <AtomButton type="submit" variant="primary" full-width size="lg" :loading="loading">
        Kayıt Ol
      </AtomButton>
    </form>

    <div class="my-4 flex items-center gap-3 text-[11px] uppercase tracking-wider text-neutral-400">
      <span class="h-px flex-1 bg-neutral-200" />
      <span>veya</span>
      <span class="h-px flex-1 bg-neutral-200" />
    </div>

    <AtomButton type="button" variant="outline" full-width size="lg" :disabled="loading" @click="handleGoogleRegister">
      Google ile Devam Et
    </AtomButton>

    <p class="mt-5 text-center text-xs text-neutral-600">
      Zaten hesabın var mı? <NuxtLink to="/login" class="font-semibold underline">Giriş Yap</NuxtLink>
    </p>
  </div>
</template>
