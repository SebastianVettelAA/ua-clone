<script setup lang="ts">
const uiStore = useUiStore()
const { login, loginWithGoogle, loading } = useAuth()
const { addProductToCart } = useCart()
const { errors, rules, validateForm, clearErrors } = useFormValidation()

const loginEmail = ref('')
const loginPassword = ref('')
const loginError = ref('')

const qvVariantId = ref('')
const qvSize = ref('')

watch(
  () => uiStore.quickViewProduct,
  (product) => {
    if (!product) return
    const firstVariant = product.variants[0]
    qvVariantId.value = firstVariant?.id ?? ''
    qvSize.value = firstVariant?.sizes.find((s) => s.stock > 0)?.label ?? ''
  }
)

const qvVariant = computed(() =>
  uiStore.quickViewProduct?.variants.find((v) => v.id === qvVariantId.value) ??
  uiStore.quickViewProduct?.variants[0]
)

async function submitLogin(): Promise<void> {
  clearErrors()
  loginError.value = ''
  const valid = validateForm({
    email: { value: loginEmail.value, rules: [rules.required('E-posta'), rules.email()] },
    password: { value: loginPassword.value, rules: [rules.required('Şifre'), rules.minLength(6, 'Şifre')] },
  })
  if (!valid) return
  const res = await login(loginEmail.value, loginPassword.value)
  if (!res.ok) {
    loginError.value = res.error || 'Giriş yapılamadı.'
    return
  }
  uiStore.closeModal()
}

async function submitGoogleLogin(): Promise<void> {
  loginError.value = ''
  const res = await loginWithGoogle()
  if (!res.ok) {
    loginError.value = res.error || 'Google ile giriş yapılamadı.'
    return
  }
  uiStore.closeModal()
}

function addQuickView(): void {
  if (!uiStore.quickViewProduct || !qvVariant.value || !qvSize.value) return
  addProductToCart(uiStore.quickViewProduct, qvVariant.value, qvSize.value, 1, true)
  uiStore.closeModal()
}
</script>

<template>
  <Teleport to="body">
    <div v-if="uiStore.activeModal" class="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div class="fixed inset-0 bg-black/60" @click="uiStore.closeModal()" />

      <div
        v-if="uiStore.activeModal === 'login'"
        class="relative z-10 w-full max-w-md bg-white p-6 shadow-2xl"
      >
        <div class="mb-4 flex items-center justify-between">
          <h2 class="text-base font-black uppercase tracking-wider">Giriş Yap</h2>
          <button type="button" aria-label="Kapat" @click="uiStore.closeModal()">
            <AtomIcon name="close" :size="20" />
          </button>
        </div>
        <form class="space-y-4" @submit.prevent="submitLogin">
          <MoleculeFormField id="modal-email" label="E-posta" :error="errors.email" required>
            <template #default="{ hasError }">
              <AtomInput id="modal-email" v-model="loginEmail" type="email" :has-error="hasError" />
            </template>
          </MoleculeFormField>
          <MoleculeFormField id="modal-password" label="Şifre" :error="errors.password" required>
            <template #default="{ hasError }">
              <AtomInput id="modal-password" v-model="loginPassword" type="password" :has-error="hasError" />
            </template>
          </MoleculeFormField>
          <p v-if="loginError" class="text-xs font-medium text-red-700">{{ loginError }}</p>
          <AtomButton type="submit" variant="primary" full-width :loading="loading">
            Giriş Yap
          </AtomButton>
        </form>

        <div class="my-4 flex items-center gap-3 text-[11px] uppercase tracking-wider text-neutral-400">
          <span class="h-px flex-1 bg-neutral-200" />
          <span>veya</span>
          <span class="h-px flex-1 bg-neutral-200" />
        </div>

        <AtomButton type="button" variant="outline" full-width :disabled="loading" @click="submitGoogleLogin">
          Google ile Giriş Yap
        </AtomButton>

        <div class="mt-4 flex justify-between text-xs text-neutral-600">
          <NuxtLink to="/register" class="underline" @click="uiStore.closeModal()">Hesap Oluştur</NuxtLink>
          <NuxtLink to="/forgot-password" class="underline" @click="uiStore.closeModal()">Şifremi Unuttum</NuxtLink>
        </div>
      </div>

      <div
        v-else-if="uiStore.activeModal === 'quick-view' && uiStore.quickViewProduct && qvVariant"
        class="relative z-10 grid w-full max-w-2xl grid-cols-1 overflow-hidden bg-white shadow-2xl md:grid-cols-2"
      >
        <img
          :src="qvVariant.imageUrl"
          :alt="uiStore.quickViewProduct.name"
          class="aspect-[4/5] w-full bg-neutral-100 object-cover"
        >
        <div class="flex flex-col justify-between p-6">
          <div class="space-y-3">
            <div class="flex items-start justify-between gap-2">
              <h2 class="text-lg font-black text-neutral-950">{{ uiStore.quickViewProduct.name }}</h2>
              <button type="button" aria-label="Kapat" @click="uiStore.closeModal()">
                <AtomIcon name="close" :size="20" />
              </button>
            </div>
            <MoleculeProductPrice
              :price="uiStore.quickViewProduct.price"
              :original-price="uiStore.quickViewProduct.originalPrice"
              :discount-percent="uiStore.quickViewProduct.discountPercent"
              :is-outlet="uiStore.quickViewProduct.isOutlet"
            />
            <p class="text-xs text-neutral-600">{{ uiStore.quickViewProduct.shortDescription }}</p>
            <MoleculeColorPicker v-model="qvVariantId" :variants="uiStore.quickViewProduct.variants" />
            <MoleculeSizeSelector v-model="qvSize" :sizes="qvVariant.sizes" />
          </div>
          <div class="mt-6 space-y-2">
            <AtomButton variant="primary" full-width :disabled="!qvSize" @click="addQuickView">
              Sepete Ekle
            </AtomButton>
            <NuxtLink
              :to="`/product/${uiStore.quickViewProduct.slug}`"
              class="block text-center text-xs font-semibold underline"
              @click="uiStore.closeModal()"
            >
              Ürün Detayına Git
            </NuxtLink>
          </div>
        </div>
      </div>
    </div>
  </Teleport>
</template>
