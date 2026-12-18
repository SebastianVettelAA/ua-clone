<script setup lang="ts">
useSeoMeta({
  title: 'Gizlilik Politikası | UA Klon',
  description: 'Kişisel verilerin korunması ve gizlilik ilkeleri.',
  ogTitle: 'Gizlilik Politikası | UA Klon',
})
</script>

<template>
  <div class="mx-auto max-w-4xl space-y-6 px-4 py-12 lg:px-6">
    <MoleculeBreadcrumb :items="[{ label: 'Gizlilik Politikası' }]" />
    <h1 class="text-3xl font-black uppercase tracking-tight">Gizlilik Politikası</h1>
    <div class="space-y-4 text-sm leading-relaxed text-neutral-700">
      <p>
        Bu uygulama eğitim amaçlı geliştirilmiştir. Kullanıcı girişi için Firebase Authentication ve hesap verileri
        için Cloud Firestore kullanılır. Gerçek kredi kartı veya hassas kişisel veri girilmesi önerilmez.
      </p>
      <p>
        Her kullanıcı yalnızca kendi profil, sepet, favori, adres ve sipariş kayıtlarına erişebilir. Güvenlik kuralları
        Firestore üzerinde kimlik doğrulamaya bağlı olarak tanımlanır.
      </p>
      <p>
        Uygulama ortam değişkenleri (<code>.env</code>) aracılığıyla yapılandırılır ve gizli anahtarlar kaynak kod
        deposunda tutulmaz.
      </p>
    </div>
  </div>
</template>
