<script setup lang="ts">
useSeoMeta({
  title: 'İade ve Değişim Koşulları | UA Klon',
  description: '14 gün içinde ücretsiz iade ve değişim süreci bilgileri.',
  ogTitle: 'İade ve Değişim Koşulları | UA Klon',
})
</script>

<template>
  <div class="mx-auto max-w-4xl space-y-6 px-4 py-12 lg:px-6">
    <MoleculeBreadcrumb :items="[{ label: 'İade ve Değişim Koşulları' }]" />
    <h1 class="text-3xl font-black uppercase tracking-tight">İade ve Değişim Koşulları</h1>
    <div class="space-y-4 text-sm leading-relaxed text-neutral-700">
      <p>
        Teslim tarihinden itibaren 14 gün içerisinde kullanılmamış, yıkanmamış ve orijinal etiketi üzerinde olan
        ürünleri ücretsiz olarak iade edebilirsiniz.
      </p>
      <ul class="list-disc space-y-2 pl-5">
        <li>İade talebinizi hesabınızdaki <strong>Siparişlerim</strong> bölümünden oluşturabilirsiniz.</li>
        <li>Hijyen koşulları gereği spor iç giyim ve çoraplarda ambalajı açılmış ürünler iade kapsamı dışındadır.</li>
        <li>Onaylanan iadelerin tutarı simülasyon ortamında 3–5 iş günü içinde tanımlanır.</li>
      </ul>
    </div>
  </div>
</template>
