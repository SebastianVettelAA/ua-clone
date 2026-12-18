<script setup lang="ts">
import type { ShippingMethod } from '~/types'
import { EXPRESS_SHIPPING_COST, formatPrice } from '~/utils/format'

definePageMeta({
  layout: 'checkout',
  middleware: ['cart-not-empty'],
})

const authStore = useAuthStore()
const uiStore = useUiStore()
const { items, subtotal, calculateShippingCost, placeOrder } = useCart()
const { errors, rules, validateForm, clearErrors } = useFormValidation()

const step = ref<1 | 2 | 3>(1)
const submitting = ref(false)
const submitError = ref('')

// Adım 1: Adres
const addressTitle = ref('Ev Adresim')
const fullName = ref(authStore.user?.displayName || '')
const phone = ref(authStore.user?.phone || '')
const city = ref('Bursa')
const district = ref('Osmangazi')
const neighborhood = ref('')
const fullAddress = ref('')
const postalCode = ref('16000')

// Adım 2: Kargo
const shippingMethod = ref<ShippingMethod>('standard')
const shippingCost = computed(() => calculateShippingCost(shippingMethod.value))
const total = computed(() => subtotal.value + shippingCost.value)

// Adım 3: Simüle Ödeme
const cardHolder = ref('')
const cardNumber = ref('')
const cardExpiry = ref('')
const cardCvv = ref('')

const steps = [
  { num: 1 as const, label: 'Adres Bilgileri' },
  { num: 2 as const, label: 'Kargo Seçimi' },
  { num: 3 as const, label: 'Ödeme (Simülasyon)' },
]

function nextFromAddress(): void {
  clearErrors()
  const ok = validateForm({
    fullName: { value: fullName.value, rules: [rules.required('Ad Soyad')] },
    phone: { value: phone.value, rules: [rules.required('Telefon'), rules.phone()] },
    city: { value: city.value, rules: [rules.required('İl')] },
    district: { value: district.value, rules: [rules.required('İlçe')] },
    fullAddress: { value: fullAddress.value, rules: [rules.required('Açık adres'), rules.minLength(10, 'Açık adres')] },
  })
  if (ok) step.value = 2
}

async function handleCompleteOrder(): Promise<void> {
  clearErrors()
  submitError.value = ''
  if (!authStore.isAuthenticated) {
    submitError.value = 'Siparişi tamamlamak için lütfen giriş yapın.'
    uiStore.openLoginModal()
    return
  }
  const ok = validateForm({
    cardHolder: { value: cardHolder.value, rules: [rules.required('Kart üzerindeki ad')] },
    cardNumber: { value: cardNumber.value, rules: [rules.required('Kart numarası'), rules.cardNumber()] },
    cardExpiry: { value: cardExpiry.value, rules: [rules.required('Son kullanma tarihi'), rules.cardExpiry()] },
    cardCvv: { value: cardCvv.value, rules: [rules.required('CVV'), rules.cvv()] },
  })
  if (!ok) return

  submitting.value = true
  try {
    const cleanCard = cardNumber.value.replace(/\s+/g, '')
    const res = await placeOrder({
      shippingAddress: {
        title: addressTitle.value || 'Teslimat Adresi',
        fullName: fullName.value,
        phone: phone.value,
        city: city.value,
        district: district.value,
        neighborhood: neighborhood.value,
        fullAddress: fullAddress.value,
        postalCode: postalCode.value,
        isDefault: false,
      },
      shippingMethod: shippingMethod.value,
      paymentSummary: `Simüle Kart **** ${cleanCard.slice(-4)}`,
    })
    if (!res.ok || !res.orderId) {
      submitError.value = res.error || 'Sipariş oluşturulamadı.'
      return
    }
    await navigateTo(`/order-confirmation/${res.orderId}`)
  } finally {
    submitting.value = false
  }
}
</script>

<template>
  <div class="grid grid-cols-1 gap-8 lg:grid-cols-3">
    <div class="space-y-6 lg:col-span-2">
      <div class="grid grid-cols-3 gap-2 border-b border-neutral-200 pb-4">
        <button
          v-for="s in steps"
          :key="s.num"
          type="button"
          class="flex items-center gap-2 text-left text-xs font-bold uppercase tracking-wide"
          :class="step >= s.num ? 'text-neutral-950' : 'text-neutral-400'"
          @click="s.num < step ? (step = s.num) : undefined"
        >
          <span
            class="flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[11px]"
            :class="step >= s.num ? 'bg-neutral-950 text-white' : 'bg-neutral-200 text-neutral-600'"
          >
            {{ s.num }}
          </span>
          <span class="hidden sm:inline">{{ s.label }}</span>
        </button>
      </div>

      <section v-if="step === 1" class="border border-neutral-200 bg-white p-6 space-y-4">
        <h1 class="text-lg font-black uppercase">1. Teslimat Adresi</h1>
        <div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <MoleculeFormField id="co-title" label="Adres Başlığı">
            <AtomInput id="co-title" v-model="addressTitle" placeholder="Ev / İş" />
          </MoleculeFormField>
          <MoleculeFormField id="co-name" label="Ad Soyad" :error="errors.fullName" required>
            <template #default="{ hasError }">
              <AtomInput id="co-name" v-model="fullName" :has-error="hasError" />
            </template>
          </MoleculeFormField>
          <MoleculeFormField id="co-phone" label="Telefon" :error="errors.phone" required>
            <template #default="{ hasError }">
              <AtomInput id="co-phone" v-model="phone" type="tel" placeholder="05XX XXX XX XX" :has-error="hasError" />
            </template>
          </MoleculeFormField>
          <MoleculeFormField id="co-city" label="İl" :error="errors.city" required>
            <template #default="{ hasError }">
              <AtomInput id="co-city" v-model="city" :has-error="hasError" />
            </template>
          </MoleculeFormField>
          <MoleculeFormField id="co-district" label="İlçe" :error="errors.district" required>
            <template #default="{ hasError }">
              <AtomInput id="co-district" v-model="district" :has-error="hasError" />
            </template>
          </MoleculeFormField>
          <MoleculeFormField id="co-postal" label="Posta Kodu">
            <AtomInput id="co-postal" v-model="postalCode" />
          </MoleculeFormField>
        </div>
        <MoleculeFormField id="co-addr" label="Açık Adres" :error="errors.fullAddress" required>
          <template #default="{ hasError }">
            <AtomTextarea id="co-addr" v-model="fullAddress" :rows="3" :has-error="hasError" />
          </template>
        </MoleculeFormField>
        <div class="flex justify-end">
          <AtomButton variant="primary" size="lg" @click="nextFromAddress">Kargoya Geç</AtomButton>
        </div>
      </section>

      <section v-else-if="step === 2" class="border border-neutral-200 bg-white p-6 space-y-4">
        <h1 class="text-lg font-black uppercase">2. Kargo Seçimi</h1>
        <label class="flex cursor-pointer items-center justify-between border p-4" :class="shippingMethod === 'standard' ? 'border-neutral-950 bg-neutral-50' : 'border-neutral-200'">
          <div class="flex items-center gap-3">
            <input v-model="shippingMethod" type="radio" value="standard" class="accent-neutral-950">
            <div>
              <p class="text-sm font-bold">Standart Kargo</p>
              <p class="text-xs text-neutral-500">2–4 iş günü teslimat</p>
            </div>
          </div>
          <span class="text-sm font-bold">
            {{ calculateShippingCost('standard') === 0 ? 'Ücretsiz' : formatPrice(calculateShippingCost('standard')) }}
          </span>
        </label>
        <label class="flex cursor-pointer items-center justify-between border p-4" :class="shippingMethod === 'express' ? 'border-neutral-950 bg-neutral-50' : 'border-neutral-200'">
          <div class="flex items-center gap-3">
            <input v-model="shippingMethod" type="radio" value="express" class="accent-neutral-950">
            <div>
              <p class="text-sm font-bold">Ekspres Kargo</p>
              <p class="text-xs text-neutral-500">1 iş gününde hızlı teslimat</p>
            </div>
          </div>
          <span class="text-sm font-bold">{{ formatPrice(EXPRESS_SHIPPING_COST) }}</span>
        </label>
        <div class="flex justify-between pt-2">
          <AtomButton variant="outline" @click="step = 1">Geri</AtomButton>
          <AtomButton variant="primary" size="lg" @click="step = 3">Ödemeye Geç</AtomButton>
        </div>
      </section>

      <section v-else class="border border-neutral-200 bg-white p-6 space-y-4">
        <div class="flex items-center justify-between">
          <h1 class="text-lg font-black uppercase">3. Ödeme Bilgileri</h1>
          <AtomBadge variant="warning">Simülasyon</AtomBadge>
        </div>
        <p class="text-xs text-neutral-600">
          Gerçek ödeme alınmaz. Test için herhangi bir 16 haneli sayı (ör. <code>4111111111111111</code>) girebilirsiniz.
        </p>
        <MoleculeFormField id="co-holder" label="Kart Üzerindeki İsim" :error="errors.cardHolder" required>
          <template #default="{ hasError }">
            <AtomInput id="co-holder" v-model="cardHolder" :has-error="hasError" />
          </template>
        </MoleculeFormField>
        <MoleculeFormField id="co-card" label="Kart Numarası" :error="errors.cardNumber" required>
          <template #default="{ hasError }">
            <AtomInput id="co-card" v-model="cardNumber" placeholder="4111111111111111" :has-error="hasError" />
          </template>
        </MoleculeFormField>
        <div class="grid grid-cols-2 gap-4">
          <MoleculeFormField id="co-exp" label="Son Kullanma (AA/YY)" :error="errors.cardExpiry" required>
            <template #default="{ hasError }">
              <AtomInput id="co-exp" v-model="cardExpiry" placeholder="12/29" :has-error="hasError" />
            </template>
          </MoleculeFormField>
          <MoleculeFormField id="co-cvv" label="CVV" :error="errors.cvv" required>
            <template #default="{ hasError }">
              <AtomInput id="co-cvv" v-model="cardCvv" placeholder="123" :has-error="hasError" />
            </template>
          </MoleculeFormField>
        </div>
        <p v-if="submitError" class="text-xs font-semibold text-red-700">{{ submitError }}</p>
        <div class="flex justify-between pt-2">
          <AtomButton variant="outline" @click="step = 2">Geri</AtomButton>
          <AtomButton variant="primary" size="lg" :loading="submitting" @click="handleCompleteOrder">
            Siparişi Onayla ({{ formatPrice(total) }})
          </AtomButton>
        </div>
      </section>
    </div>

    <aside class="h-fit border border-neutral-200 bg-white p-6 space-y-4">
      <h2 class="text-sm font-black uppercase tracking-wider">Sepet Özeti ({{ items.length }})</h2>
      <div class="max-h-60 divide-y divide-neutral-100 overflow-y-auto">
        <div
          v-for="item in items"
          :key="`${item.productId}-${item.variantId}-${item.size}`"
          class="flex items-center justify-between gap-2 py-2 text-xs"
        >
          <span class="truncate">{{ item.name }} ({{ item.size }}) × {{ item.quantity }}</span>
          <span class="shrink-0 font-semibold">{{ formatPrice(item.price * item.quantity) }}</span>
        </div>
      </div>
      <AtomDivider />
      <div class="space-y-1.5 text-sm">
        <div class="flex justify-between text-neutral-600">
          <span>Ara Toplam</span>
          <span>{{ formatPrice(subtotal) }}</span>
        </div>
        <div class="flex justify-between text-neutral-600">
          <span>Kargo</span>
          <span>{{ shippingCost === 0 ? 'Ücretsiz' : formatPrice(shippingCost) }}</span>
        </div>
        <div class="flex justify-between pt-2 text-base font-black">
          <span>Genel Toplam</span>
          <span>{{ formatPrice(total) }}</span>
        </div>
      </div>
    </aside>
  </div>
</template>
