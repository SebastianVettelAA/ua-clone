<script setup lang="ts">
useSeoMeta({
  title: 'Hakkımızda | UA Klon',
  description: 'UA Klon eğitim amaçlı spor giyim ve ayakkabı e-ticaret ön yüz projesinin hikayesi.',
  ogTitle: 'Hakkımızda | UA Klon',
})
</script>

<template>
  <div class="mx-auto max-w-4xl space-y-8 px-4 py-12 lg:px-6">
    <MoleculeBreadcrumb :items="[{ label: 'Hakkımızda' }]" />
    <header>
      <p class="text-xs font-bold uppercase tracking-widest text-neutral-500">Kurumsal</p>
      <h1 class="mt-2 text-3xl font-black uppercase tracking-tight">Hakkımızda</h1>
    </header>
    <div class="space-y-4 text-sm leading-relaxed text-neutral-700">
      <p>
        UA Klon, Web Programlama dersi kapsamında Nuxt, Vue 3, TypeScript, Pinia, Express ve Firebase teknolojilerini
        uygulamalı olarak göstermek amacıyla geliştirilmiş bir spor e-ticaret ön yüz projesidir.
      </p>
      <p>
        Bu platformda yer alan ürün adları, fiyatlar, kampanyalar ve yer tutucu görseller tamamen eğitim amaçlı örnek
        verilerdir. Gerçek bir ticari satış, ödeme veya kargo işlemi yapılmaz.
      </p>
    </div>
    <div class="grid grid-cols-1 gap-4 md:grid-cols-3">
      <div class="border border-neutral-200 p-5">
        <p class="text-2xl font-black">107+</p>
        <p class="mt-1 text-xs text-neutral-600">Örnek performans ürünü</p>
      </div>
      <div class="border border-neutral-200 p-5">
        <p class="text-2xl font-black">10</p>
        <p class="mt-1 text-xs text-neutral-600">Kategori ve spor alanı</p>
      </div>
      <div class="border border-neutral-200 p-5">
        <p class="text-2xl font-black">8</p>
        <p class="mt-1 text-xs text-neutral-600">Özel teknoloji koleksiyonu</p>
      </div>
    </div>
  </div>
</template>
