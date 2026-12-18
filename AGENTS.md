# AGENTS.md — Proje Kuralları

## Proje Özeti
**Hedef Site:** Under Armour Türkiye (`https://www.underarmour.com.tr/`) — eğitim amaçlı ön yüz klonu.  
**Çalışma Biçimi:** Bireysel dönem projesi (Web Programlama Dersi).  
**Teknoloji Yığını:** Nuxt 4 (Nuxt 3 API uyumlu, `app/` dizin yapısı), Vue 3 (`<script setup lang="ts">`), TypeScript (`strict: true`), Pinia, Tailwind CSS, Express (yerel JSON API), Firebase (Authentication + Cloud Firestore), Atomic Design.

> Not: `npx nuxi@latest init` komutu Nuxt 4.7.1 kurmuştur. Tüm Nuxt 3 kavramları (`pages/`, `layouts/`, `routeRules`, `useAsyncData`, `useFetch`, `useSeoMeta`, auto-import) aynı şekilde kullanılmaktadır; dizin kökü `app/` altındadır.

## Mimari ve Atomic Design Kuralları
1. Tüm Vue bileşenleri `<script setup lang="ts">` ile yazılır. **Options API yasaktır.**
2. TypeScript `strict: true` aktiftir. **Açık `any` kullanımı kesinlikle yasaktır.**
3. Tüm veri modelleri ve API yanıt tipleri `app/types/` klasöründe merkezi olarak tutulur.
4. Atomic Design katman kuralları:
   - `app/components/atoms/`: En küçük, tek sorumlu UI parçaları (en az 15). Store veya API çağrısı içermez.
   - `app/components/molecules/`: Birden fazla atomun birleşimi (en az 12). Yalnızca `props` ve `emits` ile çalışır; store'a doğrudan erişmez.
   - `app/components/organisms/`: Bağımsız arayüz bölümleri (en az 8). Gerekirse composable ve Pinia store kullanabilir.
   - `app/layouts/`: Sayfa iskeletleri (`default`, `auth`, `checkout`, `account`). Veri çekmez, yalnızca yerleşim ve `<slot />` sağlar.
   - `app/pages/`: Rotaya karşılık gelir (en az 15). Veriyi çeker (`useAsyncData`/`useFetch`) ve organism'leri bir araya getirir.
   - **Bağımlılık yönü yalnızca yukarı doğrudur:** atom → molecule → organism. Ters yönde import yasaktır.

## Durum Yönetimi, Rotalar ve Render Kuralları
- **Pinia store'ları (`app/stores/`):** En az 5 adet — `auth.ts`, `cart.ts`, `favorites.ts`, `catalog.ts`, `ui.ts`.
- **Composable'lar (`app/composables/`):** En az 6 adet — `useAuth`, `useCart`, `useProducts`, `useDebounce`, `useFormValidation`, `useToast`.
- **Route middleware (`app/middleware/`):** En az 3 adet — `auth.ts`, `guest.ts`, `cart-not-empty.ts`.
- **Render modları (`nuxt.config.ts` → `routeRules`):**
  - SSR (en az 6 rota): Ana sayfa, kategori, ürün detay, arama, koleksiyon/marka, outlet.
  - SSG / Prerender (en az 4 rota): Hakkımızda, SSS, iletişim, gizlilik, iade, kullanım koşulları, mağazalar.
  - CSR / `ssr: false` (en az 2 rota): Sepet, ödeme, sipariş onayı, giriş/kayıt/şifre sıfırlama, hesabım alt sayfaları.
- Açık sayfalarda `useSeoMeta` / `useHead` ile başlık, açıklama ve Open Graph etiketleri zorunludur.
- Veri çeken her sayfada **yükleme (skeleton/spinner)**, **hata** ve **boş durum** ekranları bulunur.
- SSR sayfalarında hidrasyon uyuşmazlığı hatası bulunmamalıdır; konsol temiz olmalıdır.

## Veri Katmanı Kuralları
- **Katalog verisi (Express + JSON):** `server-api/` altında öğrenci tarafından yazılmış özel Express sunucusu (port `3001`). `json-server` kullanılmaz. En az 12 GET ucu, 100 ürün, 10 kategori, 8 alt seri/marka. En az 2 uç filtre/sıralama/sayfalama destekler.
- **Kullanıcıya özel veri (Firebase):** `app/plugins/firebase.client.ts`. Authentication + Cloud Firestore (en az 4 koleksiyon: `users`, `carts`, `orders`, `favorites`, `addresses`, `reviews`).
- Gerçek ödeme, kargo veya stok entegrasyonu yapılmaz; bu adımlar simüle edilir.

## Güvenlik, Etik ve Git Kuralları
- Hedef sitenin logosu, ürün fotoğrafları ve metinleri doğrudan kopyalanmaz; scraping yasaktır.
- API anahtarları ve Firebase gizli bilgileri repoya veya yapay zeka bağlamına verilmez; `.env.example` sağlanır.
- Üretilen kod test edilmeden commit edilmez.
- En az 50 küçük ve anlamlı commit mesajı kullanılır (`feat:`, `fix:`, `chore:`, `docs:`, `refactor:`).
