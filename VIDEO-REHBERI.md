# Demo Video Çekim Rehberi (3–5 Dakika)

Bu rehber, hocanın duyurusuna uygun olarak **hem arayüzü hem de kodu** göstererek 3–5 dakikalık bir demo videosu çekmen için hazırlandı.

## Çekim Öncesi Hazırlık
1. Terminal 1'de `npm run api` (port `3001`) çalıştır.
2. Terminal 2'de `npm run dev` (port `3000`) çalıştır.
3. Tarayıcıda iki sekme yan yana aç:
   - Sol: `https://www.underarmour.com.tr/` (hedef site)
   - Sağ: `http://localhost:3000` (senin projen)
4. VS Code'da şu dosyaları sekme olarak hazır tut:
   - `app/stores/` (`auth.ts`, `cart.ts`, `favorites.ts`, `catalog.ts`, `ui.ts`)
   - `app/components/atoms/` ve `app/components/molecules/`
   - `app/components/organisms/OrganismHeader.vue`, `OrganismFilterSidebar.vue`
   - `app/layouts/` (`default.vue`, `auth.vue`, `checkout.vue`, `account.vue`)
   - `nuxt.config.ts` (`routeRules`: SSR / SSG / CSR)
   - `server-api/src/index.ts` (Express 5 API)
   - `AGENTS.md` ve `AI-LOG.md`

---

## Dakika Dakika Akış Planı

### 0:00 – 0:45 | Giriş ve Yan Yana Karşılaştırma
- Projenin adını ve hedef site olarak Under Armour Türkiye'yi seçme gerekçesini söyle.
- Ana sayfa, koyu üst bar, `YENİ / Erkek / Kadın / Çocuk / Aksesuar / Ayakkabı / OUTLET` hover mega menüsü ve sayfa karartma katmanını (backdrop) orijinal siteyle yan yana göster.

### 0:45 – 2:00 | Ana Alışveriş Akışı (Arayüz)
1. **Arama ve Kategori:** Üst menüden `Erkek → Alt Giyim` → sol akordiyon menüden `Şortlar` / `Renk` / `Beden` / `Fiyat` filtrelerini göster.
2. **Ürün Detayı:** Bir ürüne tıkla (`/product/[id]`), renk/beden seç, varsa Firestore değerlendirme bölümünü göster.
3. **Sepet:** Sepete ekle, sağdan açılan `OrganismMiniCart` çekmecesini ve `/cart` sayfasını göster.
4. **Ödeme & Sipariş:** `/checkout` sayfasında 3 adımlı akışı (Adres → Kargo → Ödeme simülasyonu) tamamla ve `/order-confirmation/[id]` ekranını göster.

### 2:00 – 3:45 | Kod ve Mimari Gösterimi (Hocanın İstediği Bölüm)
- **Pinia Store'lar (`app/stores/`):**
  - `auth.ts`: Firebase kullanıcı oturumu ve profil durumu.
  - `cart.ts`: Sepet ürünleri, adet ve ara toplam hesaplamaları.
  - `favorites.ts`: Favori ürün ID listesi.
  - `catalog.ts`: Kategori/koleksiyon önbelleği.
  - `ui.ts`: Mini sepet, mobil menü, filtre çekmecesi ve modal durumları.
- **Atomic Design Bileşenleri (`app/components/`):**
  - *Atoms (16):* Store/API çağrısı yapmayan temel parçalar (`AtomButton`, `AtomInput`, `AtomBadge`, `AtomPrice`, `AtomRating`, ...).
  - *Molecules (12):* Yalnızca `props`/`emits` ile çalışan birleşik parçalar (`MoleculeSearchBar`, `MoleculeCartItem`, `MoleculeSizeSelector`, `MoleculeColorPicker`, `MoleculeFormField`, ...).
  - *Organisms (10):* Store ve composable kullanan büyük bloklar (`OrganismHeader`, `OrganismFilterSidebar`, `OrganismProductCard`, `OrganismMiniCart`, ...).
- **Sayfa ve Layout Kullanımı (`app/layouts/` + `app/pages/`):**
  - `default.vue`: Alışveriş ve bilgilendirme sayfaları (`index`, `category/[slug]`, `product/[id]`, `search`, `collection/[slug]`, `outlet`).
  - `auth.vue`: `login`, `register`, `forgot-password`.
  - `checkout.vue`: `checkout`, `order-confirmation/[id]`.
  - `account.vue`: `account/profile`, `orders`, `addresses`, `favorites`, `reviews`.
- **Render Modları (`nuxt.config.ts`):** `routeRules` üzerinden hangi sayfaların SSR (6+), SSG (7) ve CSR (12) olduğunu kısaca göster.

### 3:45 – 4:30 | Express API, Firebase & AI Süreci
- `server-api/src/index.ts` (14 uçlu Express 5 API, `json-server` yok) ve `server-api/data/` (107 ürün, 10 kategori, 8 koleksiyon) ile `public/images/products/` (beyaz arka planlı 6 yerel ürün görseli).
- Firebase Auth (E-posta/Şifre + Google ile Giriş), ürün detayında Firestore yorum ekleme/silme ve `firestore.rules`.
- Kök dizindeki `AGENTS.md`, `AI-LOG.md` (14 kayıt), `RAPOR.md` ve `git log --oneline` ile küçük/anlamlı commit disiplinini gösterip bitir.
