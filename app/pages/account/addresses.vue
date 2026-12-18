<script setup lang="ts">
import { addDoc, collection, deleteDoc, doc, getDocs, query, where } from 'firebase/firestore'
import type { Address } from '~/types'

definePageMeta({
  layout: 'account',
  middleware: ['auth'],
})

const authStore = useAuthStore()
const toast = useToast()
const { errors, rules, validateForm, clearErrors } = useFormValidation()

const addresses = ref<Address[]>([])
const loading = ref(true)
const showForm = ref(false)

const title = ref('Ev Adresim')
const fullName = ref('')
const phone = ref('')
const city = ref('Bursa')
const district = ref('Osmangazi')
const fullAddress = ref('')
const postalCode = ref('16000')

async function loadAddresses(): Promise<void> {
  loading.value = true
  try {
    const fb = useNuxtApp().$firebase
    if (fb?.isConfigured && fb.db && authStore.user) {
      const q = query(collection(fb.db, 'addresses'), where('userId', '==', authStore.user.uid))
      const snap = await getDocs(q)
      addresses.value = snap.docs.map((d) => ({ ...(d.data() as Omit<Address, 'id'>), id: d.id }))
    }
  } finally {
    loading.value = false
  }
}

async function addAddress(): Promise<void> {
  clearErrors()
  const ok = validateForm({
    title: { value: title.value, rules: [rules.required('Adres başlığı')] },
    fullName: { value: fullName.value, rules: [rules.required('Ad Soyad')] },
    phone: { value: phone.value, rules: [rules.required('Telefon'), rules.phone()] },
    fullAddress: { value: fullAddress.value, rules: [rules.required('Açık adres'), rules.minLength(10, 'Açık adres')] },
  })
  if (!ok) return

  const fb = useNuxtApp().$firebase
  if (!fb?.isConfigured || !fb.db || !authStore.user) {
    toast.error('Firebase bağlantısı yok')
    return
  }

  const newAddr: Omit<Address, 'id'> = {
    userId: authStore.user.uid,
    title: title.value.trim(),
    fullName: fullName.value.trim(),
    phone: phone.value.trim(),
    city: city.value.trim(),
    district: district.value.trim(),
    neighborhood: '',
    fullAddress: fullAddress.value.trim(),
    postalCode: postalCode.value.trim(),
    isDefault: addresses.value.length === 0,
    createdAt: new Date().toISOString(),
  }

  await addDoc(collection(fb.db, 'addresses'), newAddr)
  toast.success('Adres eklendi')
  showForm.value = false
  fullAddress.value = ''
  await loadAddresses()
}

async function removeAddress(id: string): Promise<void> {
  const fb = useNuxtApp().$firebase
  if (!fb?.isConfigured || !fb.db) return
  await deleteDoc(doc(fb.db, 'addresses', id))
  toast.info('Adres silindi')
  await loadAddresses()
}

onMounted(() => {
  void loadAddresses()
})
</script>

<template>
  <div class="space-y-6">
    <div class="flex items-center justify-between">
      <h1 class="text-2xl font-black uppercase tracking-tight">Adreslerim</h1>
      <AtomButton variant="primary" size="sm" @click="showForm = !showForm">
        {{ showForm ? 'Vazgeç' : 'Yeni Adres Ekle' }}
      </AtomButton>
    </div>

    <form v-if="showForm" class="space-y-4 border border-neutral-200 bg-neutral-50 p-6" @submit.prevent="addAddress">
      <div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <MoleculeFormField id="ad-title" label="Başlık" :error="errors.title" required>
          <template #default="{ hasError }">
            <AtomInput id="ad-title" v-model="title" :has-error="hasError" />
          </template>
        </MoleculeFormField>
        <MoleculeFormField id="ad-name" label="Ad Soyad" :error="errors.fullName" required>
          <template #default="{ hasError }">
            <AtomInput id="ad-name" v-model="fullName" :has-error="hasError" />
          </template>
        </MoleculeFormField>
        <MoleculeFormField id="ad-phone" label="Telefon" :error="errors.phone" required>
          <template #default="{ hasError }">
            <AtomInput id="ad-phone" v-model="phone" type="tel" :has-error="hasError" />
          </template>
        </MoleculeFormField>
        <MoleculeFormField id="ad-city" label="İl">
          <AtomInput id="ad-city" v-model="city" />
        </MoleculeFormField>
        <MoleculeFormField id="ad-dist" label="İlçe">
          <AtomInput id="ad-dist" v-model="district" />
        </MoleculeFormField>
        <MoleculeFormField id="ad-zip" label="Posta Kodu">
          <AtomInput id="ad-zip" v-model="postalCode" />
        </MoleculeFormField>
      </div>
      <MoleculeFormField id="ad-full" label="Açık Adres" :error="errors.fullAddress" required>
        <template #default="{ hasError }">
          <AtomTextarea id="ad-full" v-model="fullAddress" :rows="3" :has-error="hasError" />
        </template>
      </MoleculeFormField>
      <AtomButton type="submit" variant="primary">Adresi Kaydet</AtomButton>
    </form>

    <div v-if="loading" class="py-10 text-center">
      <AtomSpinner size="lg" />
    </div>
    <MoleculeEmptyState
      v-else-if="addresses.length === 0"
      title="Kayıtlı adresiniz yok"
      description="Hızlı ödeme için teslimat adresinizi ekleyebilirsiniz."
    />
    <div v-else class="grid grid-cols-1 gap-4 md:grid-cols-2">
      <article v-for="addr in addresses" :key="addr.id" class="border border-neutral-200 p-5">
        <div class="flex items-start justify-between gap-2">
          <div>
            <p class="text-sm font-bold">{{ addr.title }}</p>
            <p class="text-xs text-neutral-600">{{ addr.fullName }} · {{ addr.phone }}</p>
          </div>
          <button type="button" class="text-neutral-400 hover:text-red-700" aria-label="Sil" @click="removeAddress(addr.id)">
            <AtomIcon name="trash" :size="16" />
          </button>
        </div>
        <p class="mt-2 text-xs text-neutral-700">{{ addr.fullAddress }}</p>
        <p class="mt-1 text-xs text-neutral-500">{{ addr.district }}, {{ addr.city }} {{ addr.postalCode }}</p>
      </article>
    </div>
  </div>
</template>
