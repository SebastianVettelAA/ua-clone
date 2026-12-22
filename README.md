# UA Klon — Web Programlama Dönem Projesi

Under Armour Türkiye (`https://www.underarmour.com.tr/`) e-ticaret sitesinin eğitim amaçlı ön yüz klonudur.

- **Seçim gerekçesi:** Erkek, kadın, çocuk, ayakkabı, koleksiyon/seri, outlet ve mağaza yapısıyla en az 15 sayfa gereksinimini fazlasıyla karşılar. Tek marka sitesi olduğu için Express API'deki **"en az 8 marka"** gereksinimi UA'nın alt serileriyle (*UA HOVR, UA Charged, HeatGear, ColdGear, Project Rock, Curry Brand, UA Flow, Unstoppable*) modellenmiştir.
- **Görseller ve telif:** Ürün ve kategori görselleri `public/images/products/` altında mankensiz, düz beyaz arka planlı 6 yerel stüdyo görselinden (`ayakkabi.jpg`, `tisort.jpg`, `pantolon.jpg`, `mont.jpg`, `sort.jpg`, `canta.jpg`) oluşur. Kampanya/banner yer tutucuları eğitim amaçlıdır.

## Teknoloji Yığını

- **Frontend:** Nuxt 4 (`app/` dizin yapısı, Nuxt 3 API uyumlu), Vue 3 (`<script setup lang="ts">`), TypeScript (`strict: true`), Pinia, Tailwind CSS
- **Mimari:** Atomic Design (`atoms` / `molecules` / `organisms` / `layouts` / `pages`)
- **Katalog API:** Özel Express 5 + TypeScript sunucusu (`server-api/`, port `3001`, yerel `.json` dosyaları; `json-server` kullanılmaz)
- **Kullanıcı Verisi:** Firebase Authentication (E-posta/Şifre + Google ile Giriş) + Cloud Firestore (profil, sepet, favori, adres, sipariş ve ürün yorumları; `firestore.rules` dahil)

## Kurulum ve Çalıştırma

### 1. Bağımlılıkları yükle
```bash
npm install
npm --prefix server-api install
```

### 2. Ortam değişkenlerini ayarla
`.env.example` dosyasını `.env` olarak kopyala ve kendi Firebase Web yapılandırma değerlerini gir:
```bash
cp .env.example .env
```

### 3. (İsteğe bağlı) Örnek katalog verilerini yeniden üret
```bash
npm run api:seed
```

### 4. İki komutla projeyi ayağa kaldır
Birinci terminal (Express API — port `3001`):
```bash
npm run api
```
İkinci terminal (Nuxt uygulaması — port `3000`):
```bash
npm run dev
```

### 5. Build ve Prerender kontrolü
```bash
npm run build
npm run generate
```

## Klasör Yapısı

```text
.
├── app/
│   ├── components/
│   │   ├── atoms/          # 16 atom bileşeni (store/API bağımlılığı yok)
│   │   ├── molecules/      # 12 molecule bileşeni (yalnızca props/emits)
│   │   └── organisms/      # 10 organism bileşeni (modallar ve çekmeceler dahil)
│   ├── layouts/            # default, auth, checkout, account
│   ├── pages/              # 25 sayfa (SSR, SSG, CSR)
│   ├── stores/             # auth, cart, favorites, catalog, ui
│   ├── composables/        # useAuth, useCart, useProducts, useDebounce, useFormValidation, useToast
│   ├── middleware/         # auth, guest, cart-not-empty
│   ├── plugins/            # firebase.client.ts
│   ├── types/              # Merkezi TypeScript arayüzleri (catalog, user, api)
│   ├── utils/              # format.ts (TRY, tarih, etiketler), categoryTree.ts (kategori hiyerarşisi)
│   ├── app.vue
│   └── error.vue
├── public/
│   └── images/products/    # 6 yerel stüdyo ürün görseli (beyaz arka plan, mankensiz)
├── server-api/
│   ├── src/                # Express 5 sunucusu (index.ts, seed.ts, types.ts)
│   └── data/               # 107 ürün, 10 kategori, 8 koleksiyon, 4 kampanya, 5 banner, 6 mağaza
├── firestore.rules         # Cloud Firestore güvenlik kuralları
├── nuxt.config.ts          # routeRules, runtimeConfig, strict TS
├── AGENTS.md               # Yapay zeka ajanı kural dosyası
├── AI-LOG.md               # Yapay zeka kullanım günlüğü (14 kayıt)
├── VIDEO-REHBERI.md        # 3–5 dk demo video çekim rehberi
├── RAPOR.md                # Kısa proje raporu (en çok 2 sayfa)
└── .env.example
```

## Sayfa ve Render Modu Tablosu

| Grup | Rota | Layout | Render Modu | Gerekçe |
| --- | --- | --- | --- | --- |
| Alışveriş | `/` | `default` | **SSR** | SEO ve ilk yükleme hızı |
| Alışveriş | `/category/[slug]` | `default` | **SSR** | Sık değişen katalog + SEO |
| Alışveriş | `/product/[id]` | `default` | **SSR** | Ürün SEO ve dinamik veri |
| Alışveriş | `/search` | `default` | **SSR** | Filtreli/sıralı arama |
| Alışveriş | `/collection/[slug]` | `default` | **SSR** | Alt seri / marka sayfası |
| Alışveriş | `/outlet` | `default` | **SSR** | İndirimli ürünler |
| Bilgilendirme | `/about`, `/faq`, `/contact`, `/privacy`, `/returns`, `/terms`, `/stores` | `default` | **SSG** | Nadiren değişen içerik |
| Satın Alma | `/cart` | `default` | **CSR** | Kullanıcıya özel sepet |
| Satın Alma | `/checkout`, `/order-confirmation/[id]` | `checkout` | **CSR** | Çok adımlı ödeme simülasyonu |
| Kimlik | `/login`, `/register`, `/forgot-password` | `auth` | **CSR** | Giriş/kayıt akışı |
| Hesap | `/account/profile`, `/account/orders`, `/account/orders/[id]`, `/account/addresses`, `/account/favorites`, `/account/reviews` | `account` | **CSR** | Giriş gerektiren hesap alanı |

## Bilinen Eksikler ve Sınırlamalar

- Gerçek ödeme, kargo ve stok entegrasyonu yapılmaz; tümü simüle edilir.
- Ürün görselleri telif kuralları gereği yer tutucu (`placehold.co`) görsellerden oluşmaktadır.
- Firebase `firestore.rules` dosyasının Firebase Console üzerinden yayımlanması ve en az bir test kullanıcısı/siparişinin oluşturulması gerekir.
