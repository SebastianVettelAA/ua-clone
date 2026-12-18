<script setup lang="ts">
import type { NuxtError } from '#app'

interface Props {
  error: NuxtError
}

const props = defineProps<Props>()

const isNotFound = computed(() => props.error.statusCode === 404)

function handleClear(): void {
  void clearError({ redirect: '/' })
}
</script>

<template>
  <div class="flex min-h-screen flex-col items-center justify-center bg-neutral-50 px-4 text-center">
    <p class="text-7xl font-black tracking-tighter text-neutral-950">
      {{ error.statusCode || 500 }}
    </p>
    <h1 class="mt-4 text-2xl font-black uppercase tracking-tight text-neutral-950">
      {{ isNotFound ? 'Sayfa Bulunamadı' : 'Beklenmeyen Bir Hata Oluştu' }}
    </h1>
    <p class="mt-2 max-w-md text-sm text-neutral-600">
      {{
        isNotFound
          ? 'Aradığınız sayfa taşınmış, silinmiş veya hiç var olmamış olabilir.'
          : 'İşleminiz şu anda gerçekleştirilemiyor. Lütfen ana sayfaya dönüp tekrar deneyin.'
      }}
    </p>
    <div class="mt-6 flex gap-3">
      <AtomButton variant="primary" @click="handleClear">Ana Sayfaya Dön</AtomButton>
      <NuxtLink to="/search">
        <AtomButton variant="outline">Ürün Ara</AtomButton>
      </NuxtLink>
    </div>
  </div>
</template>
