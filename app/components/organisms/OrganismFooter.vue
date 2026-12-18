<script setup lang="ts">
const email = ref('')
const toast = useToast()

function subscribe(): void {
  if (!email.value.includes('@')) {
    toast.error('Geçersiz e-posta', 'Lütfen geçerli bir e-posta adresi girin.')
    return
  }
  toast.success('Bültene abone olundu', 'Yeni sezon haberleri e-postanıza gönderilecek.')
  email.value = ''
}
</script>

<template>
  <footer class="mt-16 bg-neutral-950 text-neutral-300">
    <div class="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 py-12 md:grid-cols-4 lg:px-6">
      <div class="space-y-4">
        <AtomLogo inverted />
        <p class="text-xs leading-relaxed text-neutral-400">
          Eğitim amaçlı hazırlanmış performans spor giyim e-ticaret klonudur. Telifli logo veya gerçek ürün görseli kullanılmaz.
        </p>
        <form class="flex gap-2" @submit.prevent="subscribe">
          <AtomInput
            v-model="email"
            type="email"
            placeholder="E-posta adresiniz"
            class="border-neutral-700 bg-neutral-900 text-white placeholder-neutral-500"
          />
          <AtomButton type="submit" variant="secondary" size="sm">Kayıt</AtomButton>
        </form>
      </div>

      <div>
        <h3 class="mb-3 text-xs font-bold uppercase tracking-wider text-white">Kategoriler</h3>
        <ul class="space-y-2 text-xs">
          <li><NuxtLink to="/category/erkek-ayakkabi" class="hover:text-white">Erkek Ayakkabı</NuxtLink></li>
          <li><NuxtLink to="/category/kadin-ayakkabi" class="hover:text-white">Kadın Ayakkabı</NuxtLink></li>
          <li><NuxtLink to="/category/cocuk-ayakkabi" class="hover:text-white">Çocuk Ayakkabı</NuxtLink></li>
          <li><NuxtLink to="/category/aksesuar-ve-canta" class="hover:text-white">Aksesuar ve Çanta</NuxtLink></li>
          <li><NuxtLink to="/outlet" class="text-red-400 hover:text-red-300">Outlet İndirimleri</NuxtLink></li>
        </ul>
      </div>

      <div>
        <h3 class="mb-3 text-xs font-bold uppercase tracking-wider text-white">Kurumsal</h3>
        <ul class="space-y-2 text-xs">
          <li><NuxtLink to="/about" class="hover:text-white">Hakkımızda</NuxtLink></li>
          <li><NuxtLink to="/stores" class="hover:text-white">Mağazalarımız</NuxtLink></li>
          <li><NuxtLink to="/contact" class="hover:text-white">İletişim</NuxtLink></li>
          <li><NuxtLink to="/faq" class="hover:text-white">SSS / Yardım</NuxtLink></li>
        </ul>
      </div>

      <div>
        <h3 class="mb-3 text-xs font-bold uppercase tracking-wider text-white">Yasal</h3>
        <ul class="space-y-2 text-xs">
          <li><NuxtLink to="/privacy" class="hover:text-white">Gizlilik Politikası</NuxtLink></li>
          <li><NuxtLink to="/returns" class="hover:text-white">İade ve Değişim Koşulları</NuxtLink></li>
          <li><NuxtLink to="/terms" class="hover:text-white">Kullanım Koşulları</NuxtLink></li>
        </ul>
      </div>
    </div>

    <div class="border-t border-neutral-800 px-4 py-4 text-center text-[11px] text-neutral-500">
      © 2026 UA Klon — Web Programlama Dönem Projesi (Eğitim Amaçlı)
    </div>
  </footer>
</template>
