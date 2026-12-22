# Web Programlama Dönem Projesi — Kısa Rapor

**Proje:** Under Armour Türkiye E-Ticaret Ön Yüz Klonu (`ua-clone`)  
**Teknoloji Yığını:** Nuxt 4 (Vue 3, `<script setup lang="ts">`), TypeScript (`strict: true`), Pinia, Tailwind CSS, Express 5 (yerel JSON API), Firebase Authentication & Cloud Firestore  
**Çalışma Şekli:** Bireysel

---

## 1. Proje Özeti ve Mimari

Hedef site olarak kategori çeşitliliği, mega menü yapısı ve filtreleme akışı nedeniyle Under Armour Türkiye (`underarmour.com.tr`) seçilmiştir. Proje **Atomic Design** kurallarına uygun, yukarı yönlü bağımlılık disipliniyle geliştirilmiştir:

- **Bileşenler:** 16 Atom (durumsuz), 12 Molecule (`props`/`emits` tabanlı), 10 Organism (store/composable entegreli).
- **Layout & Rotalar:** 4 layout (`default`, `auth`, `checkout`, `account`), 25+ sayfa (`routeRules` ile SSR, SSG ve CSR ayrılmış).
- **Durum Yönetimi:** 5 Pinia store (`auth`, `cart`, `favorites`, `catalog`, `ui`), 6 composable ve 3 route middleware.
- **Veri Katmanı:** `json-server` yerine özel Express 5 + TypeScript sunucusu (14 GET ucu, 107 ürün, 10 kategori, 8 koleksiyon/seri) ve kullanıcı verisi için Firebase Auth + Cloud Firestore (`firestore.rules` ile korunmuş).

## 2. Karşılaşılan Zorluklar ve Çözümler

1. **Nuxt 4 Otomatik Bileşen İçe Aktarma (Component Resolution):** Bileşenler `atoms/`, `molecules/`, `organisms/` alt klasörlerinde tutulduğu için Nuxt varsayılan olarak önek ekliyordu. `nuxt.config.ts` içine `components: [{ path: '~/components', pathPrefix: false }]` eklenerek çözüldü.
2. **Express 5 Wildcard 404 Hatası:** Express 5 sürümünde `app.all('*')` sözdizimi hata verdi; bunun yerine standart `app.use((req, res) => ...)` ara yazılımı kullanıldı.
3. **Mega Menü Karartma Katmanı ve Kırık Slug'lar:** Hover mega menüde sayfanın tamamının her zaman kararması için `<Teleport to="body">` ile bağımsız `fixed inset-0 z-30 bg-black/55` katmanı eklendi. Ürün verisi denetlenerek 0 sonuç döndüren 3 alt arama filtresi (`Sweatshirt`→`Sweat`, `Eşofman`→`Jogger`/`Pantolon`) gerçek ürün adlarıyla eşleştirildi.
4. **Firebase Ortam Değişkenleri ve İzinler:** `.env` dosyası değiştirildiğinde Nuxt dev server yeniden başlatılmadan `runtimeConfig.public` güncellenmiyordu. Ayrıca `.env` ve gizli anahtarların Git deposuna ve yapay zeka bağlamına girmemesi için `.env.example` şablonu ayrıştırıldı.
5. **SSG Prerender ve Kırık Bağlantılar:** İlk `npm run build` denemesinde footer ve modal bağlantılarındaki 7 bilgilendirme rotası (`about`, `faq`, `contact`, `privacy`, `returns`, `terms`, `stores`) henüz oluşturulmadığı için prerender hatası verdi; sayfalar tamamlandıktan sonra **14 rota** hatasız prerender edildi.

## 3. Yapay Zekanın Katkısı

- **İskelet ve Tip Güvenliği:** Merkezi TypeScript arayüzleri (`catalog.ts`, `user.ts`, `api.ts`), `strict: true` ve sıfır `any` kuralına uygun bileşen ve store şablonları hızlıca üretildi.
- **Katalog ve API:** 107 ürünlük Express 5 seed verisi, filtreleme/sıralama/sayfalama uçları ve kategori hiyerarşi ağacı (`categoryTree.ts`) oluşturuldu.
- **Hata Denetimi:** Üst menüdeki tüm 48 bağlantının gerçek ürün döndürüp döndürmediği script ile doğrulanıp boş dönen filtreler tespit edildi.
- **Dokümantasyon:** `AGENTS.md`, `AI-LOG.md` ve `README.md` yapısı proje gereksinimlerine uygun biçimde güncel tutuldu.

## 4. Yapay Zekanın Yetersiz Kaldığı Noktalar ve Elle Yapılan Müdahaleler

- **Gizli Dosya ve Dış Hesap Kurulumları:** Güvenlik politikaları gereği yapay zeka `.env` dosyasını oluşturamadı/okuyamadı; Firebase proje kurulumu, Blaze bütçe uyarısı, E-posta/Şifre ve Google sağlayıcılarının açılması ve `firestore.rules` yayınlanması elle yapıldı.
- **Build Çalıştırma:** `.env` erişim kısıtı nedeniyle `npm run build` ve `npm run generate` doğrulamaları yerel PowerShell terminalinde öğrenci tarafından çalıştırıldı.
- **Görsel ve İçerik Uygunluğu:** İlk aşamada kategori tasarımında uygun görülmeyen *Spor Sütyenleri* bölümü öğrenci geri bildirimiyle kaldırılıp *Kadın Mont ve Ceket* (`kadin-mont-ve-ceket`) ile değiştirildi. Ayrıca yer tutucu ürün görselleri yerine düz beyaz arka planlı, mankensiz ve logosuz 6 yerel stüdyo görseli (`public/images/products/`) üretilip `seed.ts` ile tüm kategori ve ürünlere bağlandı.
- **Tasarım ve Auth İnce Ayarları:** Mega menü hover davranışı, karartma opaklığı, hiyerarşik kategori kenar çubuğu (sidebar), Google ile Giriş ve ürün detayında Firestore yorum ekleme/silme akışları ekran görüntüleri ve testlerle adım adım tamamlandı.

## 5. Sonuç

Proje; SSR/SSG/CSR hibrit mimarisi, Atomic Design bileşen ayrımı, Express 5 JSON API ve Firebase entegrasyonuyla dönem projesi gereksinimlerini karşılamaktadır. Ödeme, kargo ve stok işlemleri eğitim amaçlı simüle edilmiştir.
