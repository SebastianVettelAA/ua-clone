<script setup lang="ts">
const faqs = [
  {
    q: 'Siparişim ne zaman kargoya verilir?',
    a: 'Bu proje eğitim amaçlı olduğundan sipariş ve kargo süreçleri simüle edilir. Gerçek bir gönderim yapılmaz.',
  },
  {
    q: 'İade ve değişim süresi kaç gündür?',
    a: 'Kullanılmamış ve etiketi çıkarılmamış ürünlerde 14 gün içinde ücretsiz iade hakkı sunulmaktadır.',
  },
  {
    q: 'Ücretsiz kargo alt limiti nedir?',
    a: '2.500 TL ve üzeri siparişlerde standart kargo ücretsizdir. Ekspres kargo seçeneğinde sabit ücret uygulanır.',
  },
  {
    q: 'Ödeme bilgilerim güvende mi?',
    a: 'Ödeme adımı yalnızca istemci tarafında simüle edilir; gerçek kart bilgisi alınmaz veya işlenmez.',
  },
  {
    q: 'Beden seçimi yaparken nelere dikkat etmeliyim?',
    a: 'Her ürün detay sayfasında mevcut bedenler ve stok durumu gösterilir. Stokta olmayan bedenler seçilemez.',
  },
]

const openIndex = ref<number | null>(0)

useSeoMeta({
  title: 'Sıkça Sorulan Sorular | UA Klon',
  description: 'Kargo, iade, ödeme simülasyonu ve beden seçimi hakkında sıkça sorulan sorular.',
  ogTitle: 'SSS / Yardım | UA Klon',
})
</script>

<template>
  <div class="mx-auto max-w-4xl space-y-8 px-4 py-12 lg:px-6">
    <MoleculeBreadcrumb :items="[{ label: 'SSS / Yardım' }]" />
    <header>
      <p class="text-xs font-bold uppercase tracking-widest text-neutral-500">Destek</p>
      <h1 class="mt-2 text-3xl font-black uppercase tracking-tight">Sıkça Sorulan Sorular</h1>
    </header>
    <div class="divide-y divide-neutral-200 border-y border-neutral-200">
      <div v-for="(item, idx) in faqs" :key="item.q" class="py-4">
        <button
          type="button"
          class="flex w-full items-center justify-between gap-4 text-left text-sm font-bold text-neutral-950"
          @click="openIndex = openIndex === idx ? null : idx"
        >
          <span>{{ item.q }}</span>
          <AtomIcon :name="openIndex === idx ? 'minus' : 'plus'" :size="16" />
        </button>
        <p v-if="openIndex === idx" class="mt-2 text-sm leading-relaxed text-neutral-600">
          {{ item.a }}
        </p>
      </div>
    </div>
  </div>
</template>
