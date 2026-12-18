# AI-LOG.md — Yapay Zeka Kullanım Günlüğü

Bu dosya, proje süresince kullanılan yapay zeka araçlarını, önemli istemleri, üretilen çıktıların değerlendirmesini ve elle yapılan doğrulama/düzeltmeleri kayıt altına alır (hedef: en az 10 anlamlı kayıt).

| # | Tarih | Araç | İstem (Özet) | Çıktı Değerlendirmesi ve Elle Yapılan Düzeltmeler |
| --- | --- | --- | --- | --- |
| 1 | 2026-12-18 | Gemini | Proje gereksinim belgesini analiz et, iş akış şeması ve `underarmour.com.tr` için sayfa/render envanteri çıkar. | 22 sayfalık rota planı, 4 layout ve render modu dağılımı (SSR/SSG/CSR) oluşturuldu. Tek marka olduğu için 8 marka gereksiniminin UA alt serileriyle (HOVR, Charged, HeatGear, ColdGear, Project Rock, Curry, Flow, Unstoppable) karşılanmasına karar verildi. |
| 2 | 2026-12-18 | Gemini | `AGENTS.md`, `AI-LOG.md`, `.env.example` ve `nuxt.config.ts` başlangıç yapılandırmasını oluştur. | `npx nuxi@latest init` komutunun Nuxt 4.7.1 (`app/` dizin yapısı) kurduğu tespit edildi; tüm kural ve `routeRules` tanımları buna göre güncellendi. TypeScript `strict: true` aktif edildi. |
| 3 | 2026-12-18 | Gemini | `server-api/` altında Express 5 + TypeScript sunucusunu, 14 GET ucunu ve 100+ ürünlük `seed.ts` veri üreticisini yaz. | Express 5 uyumlu 404 middleware (`app.use`) kullanıldı; `products`, `categories`, `collections`, `campaigns`, `banners`, `stores` JSON verileri `placehold.co` görselleriyle telifsiz olarak üretildi. Kök `package.json`'a `api`, `api:dev`, `api:seed` eklendi. |
| 4 | 2026-12-18 | Gemini | Firebase eklentisi, `utils/format.ts`, 5 Pinia store, 6 composable ve 3 route middleware oluştur. | `firebase.client.ts` güvenli fallback ile yazıldı; `any` kullanmadan tüm store, composable ve middleware katmanları tamamlandı. |
| 5 | 2026-12-18 | Gemini | Atomic Design için `app/components/atoms/` altında 16 adet Atom bileşeni oluştur. | Store/API bağımlılığı olmadan tüm atomlar `<script setup lang="ts">` ile yazıldı; `AtomLogo` telifsiz özgün geometrik monogram olarak tasarlandı. |
| 6 | 2026-12-18 | Gemini | `app/components/molecules/` altında 12 adet Molecule bileşeni oluştur. | Yalnızca `props`/`emits` ile çalışan, store'a erişmeyen `MoleculeSearchBar`, `MoleculeFormField`, `MoleculeQuantitySelector`, `MoleculeCartItem`, `MoleculePagination` vb. bileşenler doğrudan proje klasörüne yazıldı. |
