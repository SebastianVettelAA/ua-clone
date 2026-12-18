<script setup lang="ts">
useSeoMeta({
  title: 'Kullanım Koşulları | UA Klon',
  description: 'UA Klon web sitesi kullanım şartları ve sorumluluk bildirimi.',
  ogTitle: 'Kullanım Koşulları | UA Klon',
})
</script>

<template>
  <div class="mx-auto max-w-4xl space-y-6 px-4 py-12 lg:px-6">
    <MoleculeBreadcrumb :items="[{ label: 'Kullanım Koşulları' }]" />
    <h1 class="text-3xl font-black uppercase tracking-tight">Kullanım Koşulları</h1>
    <div class="space-y-4 text-sm leading-relaxed text-neutral-700">
      <p>
        UA Klon yalnızca akademik değerlendirme ve öğrenim amacıyla oluşturulmuştur. Sitedeki tüm ürün bilgileri,
        fiyatlar ve mağaza adresleri örnek veri niteliğindedir.
      </p>
      <p>
        Ticari bir marka veya kurumla resmi bağlantısı bulunmamaktadır. Özgün tasarım ve lisanssız yer tutucu
        görseller kullanılmıştır.
      </p>
    </div>
  </div>
</template>
