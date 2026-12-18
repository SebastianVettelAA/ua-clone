<script setup lang="ts">
const { errors, rules, validateForm, clearErrors } = useFormValidation()
const toast = useToast()

const fullName = ref('')
const email = ref('')
const message = ref('')
const sent = ref(false)

function submitContact(): void {
  clearErrors()
  const ok = validateForm({
    fullName: { value: fullName.value, rules: [rules.required('Ad Soyad')] },
    email: { value: email.value, rules: [rules.required('E-posta'), rules.email()] },
    message: { value: message.value, rules: [rules.required('Mesaj'), rules.minLength(10, 'Mesaj')] },
  })
  if (!ok) return
  sent.value = true
  toast.success('Mesajınız alındı', 'Demo ortamında form gönderimi simüle edildi.')
  fullName.value = ''
  email.value = ''
  message.value = ''
}

useSeoMeta({
  title: 'İletişim | UA Klon',
  description: 'Müşteri hizmetleri iletişim bilgileri ve destek formu.',
  ogTitle: 'İletişim | UA Klon',
})
</script>

<template>
  <div class="mx-auto max-w-4xl space-y-8 px-4 py-12 lg:px-6">
    <MoleculeBreadcrumb :items="[{ label: 'İletişim' }]" />
    <header>
      <p class="text-xs font-bold uppercase tracking-widest text-neutral-500">Bize Ulaşın</p>
      <h1 class="mt-2 text-3xl font-black uppercase tracking-tight">İletişim</h1>
    </header>

    <div class="grid grid-cols-1 gap-10 md:grid-cols-2">
      <div class="space-y-4 text-sm text-neutral-700">
        <p><strong>E-posta:</strong> destek@uaklon.example</p>
        <p><strong>Telefon:</strong> 0850 555 00 00</p>
        <p><strong>Çalışma Saatleri:</strong> Hafta içi 09:00 – 18:00</p>
        <p class="text-xs text-neutral-500">
          Bu bilgiler eğitim amaçlı örnek verilerdir. Gerçek bir marka desteği sağlanmamaktadır.
        </p>
      </div>

      <form class="space-y-4 border border-neutral-200 p-6" @submit.prevent="submitContact">
        <MoleculeFormField id="contact-name" label="Ad Soyad" :error="errors.fullName" required>
          <template #default="{ hasError }">
            <AtomInput id="contact-name" v-model="fullName" :has-error="hasError" />
          </template>
        </MoleculeFormField>
        <MoleculeFormField id="contact-email" label="E-posta" :error="errors.email" required>
          <template #default="{ hasError }">
            <AtomInput id="contact-email" v-model="email" type="email" :has-error="hasError" />
          </template>
        </MoleculeFormField>
        <MoleculeFormField id="contact-message" label="Mesajınız" :error="errors.message" required>
          <template #default="{ hasError }">
            <AtomTextarea id="contact-message" v-model="message" :rows="4" :has-error="hasError" />
          </template>
        </MoleculeFormField>
        <p v-if="sent" class="text-xs font-semibold text-emerald-700">Mesajınız başarıyla kaydedildi.</p>
        <AtomButton type="submit" variant="primary" full-width>Gönder</AtomButton>
      </form>
    </div>
  </div>
</template>
