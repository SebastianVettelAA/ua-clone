<script setup lang="ts">
definePageMeta({
  layout: 'auth',
  middleware: ['guest'],
})

const route = useRoute()
const { login, loginWithGoogle, loading } = useAuth()
const { errors, rules, validateForm, clearErrors } = useFormValidation()

const email = ref('')
const password = ref('')
const serverError = ref('')

async function handleSubmit(): Promise<void> {
  clearErrors()
  serverError.value = ''
  const ok = validateForm({
    email: { value: email.value, rules: [rules.required('E-posta'), rules.email()] },
    password: { value: password.value, rules: [rules.required('Şifre'), rules.minLength(6, 'Şifre')] },
  })
  if (!ok) return

  const res = await login(email.value, password.value)
  if (!res.ok) {
    serverError.value = res.error || 'Giriş yapılamadı.'
    return
  }
  const redirect = typeof route.query.redirect === 'string' ? route.query.redirect : '/account/profile'
  await navigateTo(redirect)
}

async function handleGoogleLogin(): Promise<void> {
  serverError.value = ''
  const res = await loginWithGoogle()
  if (!res.ok) {
    serverError.value = res.error || 'Google ile giriş yapılamadı.'
    return
  }
  const redirect = typeof route.query.redirect === 'string' ? route.query.redirect : '/account/profile'
  await navigateTo(redirect)
}
</script>

<template>
  <div>
    <h1 class="mb-6 text-xl font-black uppercase tracking-tight">Giriş Yap</h1>
    <form class="space-y-4" @submit.prevent="handleSubmit">
      <MoleculeFormField id="login-email" label="E-posta" :error="errors.email" required>
        <template #default="{ hasError }">
          <AtomInput id="login-email" v-model="email" type="email" autocomplete="email" :has-error="hasError" />
        </template>
      </MoleculeFormField>
      <MoleculeFormField id="login-password" label="Şifre" :error="errors.password" required>
        <template #default="{ hasError }">
          <AtomInput id="login-password" v-model="password" type="password" autocomplete="current-password" :has-error="hasError" />
        </template>
      </MoleculeFormField>
      <p v-if="serverError" class="text-xs font-medium text-red-700" role="alert">{{ serverError }}</p>
      <AtomButton type="submit" variant="primary" full-width size="lg" :loading="loading">
        Giriş Yap
      </AtomButton>
    </form>

    <div class="my-4 flex items-center gap-3 text-[11px] uppercase tracking-wider text-neutral-400">
      <span class="h-px flex-1 bg-neutral-200" />
      <span>veya</span>
      <span class="h-px flex-1 bg-neutral-200" />
    </div>

    <AtomButton type="button" variant="outline" full-width size="lg" :disabled="loading" @click="handleGoogleLogin">
      Google ile Giriş Yap
    </AtomButton>

    <div class="mt-5 flex justify-between text-xs text-neutral-600">
      <NuxtLink to="/register" class="underline hover:text-neutral-950">Hesap Oluştur</NuxtLink>
      <NuxtLink to="/forgot-password" class="underline hover:text-neutral-950">Şifremi Unuttum</NuxtLink>
    </div>
  </div>
</template>
