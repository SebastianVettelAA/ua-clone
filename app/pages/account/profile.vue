<script setup lang="ts">
definePageMeta({
  layout: 'account',
  middleware: ['auth'],
})

const authStore = useAuthStore()
const { updateUserProfile } = useAuth()
const { errors, rules, validateForm, clearErrors } = useFormValidation()

const displayName = ref(authStore.user?.displayName || '')
const phone = ref(authStore.user?.phone || '')
const saving = ref(false)
const saveError = ref('')

watch(
  () => authStore.user,
  (u) => {
    if (!u) return
    displayName.value = u.displayName
    phone.value = u.phone
  }
)

async function handleSave(): Promise<void> {
  clearErrors()
  saveError.value = ''
  const ok = validateForm({
    displayName: { value: displayName.value, rules: [rules.required('Ad Soyad')] },
  })
  if (!ok) return

  saving.value = true
  try {
    const res = await updateUserProfile({ displayName: displayName.value, phone: phone.value })
    if (!res.ok) saveError.value = res.error || 'Kaydedilemedi.'
  } finally {
    saving.value = false
  }
}
</script>

<template>
  <div class="space-y-6">
    <h1 class="text-2xl font-black uppercase tracking-tight">Profilim</h1>
    <form class="max-w-lg space-y-4 border border-neutral-200 p-6" @submit.prevent="handleSave">
      <MoleculeFormField id="prof-email" label="E-posta">
        <AtomInput id="prof-email" :model-value="authStore.user?.email || ''" type="email" disabled />
      </MoleculeFormField>
      <MoleculeFormField id="prof-name" label="Ad Soyad" :error="errors.displayName" required>
        <template #default="{ hasError }">
          <AtomInput id="prof-name" v-model="displayName" :has-error="hasError" />
        </template>
      </MoleculeFormField>
      <MoleculeFormField id="prof-phone" label="Telefon">
        <AtomInput id="prof-phone" v-model="phone" type="tel" placeholder="05XX XXX XX XX" />
      </MoleculeFormField>
      <p v-if="saveError" class="text-xs font-medium text-red-700">{{ saveError }}</p>
      <AtomButton type="submit" variant="primary" :loading="saving">Bilgileri Kaydet</AtomButton>
    </form>
  </div>
</template>
