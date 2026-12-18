# AI-LOG.md — Yapay Zeka Kullanım Günlüğü

Bu dosya, proje süresince kullanılan yapay zeka araçlarını, önemli istemleri, üretilen çıktıların değerlendirmesini ve elle yapılan doğrulama/düzeltmeleri kayıt altına alır (hedef: en az 10 anlamlı kayıt).

| # | Tarih | Araç | İstem (Özet) | Çıktı Değerlendirmesi ve Elle Yapılan Düzeltmeler |
| --- | --- | --- | --- | --- |
| 1 | 2026-12-18 | Gemini | Proje gereksinim belgesini analiz et, iş akış şeması ve `underarmour.com.tr` için sayfa/render envanteri çıkar. | 22 sayfalık rota planı, 4 layout ve render modu dağılımı (SSR/SSG/CSR) oluşturuldu. Tek marka olduğu için 8 marka gereksiniminin UA alt serileriyle (HOVR, Charged, HeatGear, ColdGear, Project Rock, Curry, Flow, Unstoppable) karşılanmasına karar verildi. |
| 2 | 2026-12-18 | Gemini | `AGENTS.md`, `AI-LOG.md`, `.env.example` ve `nuxt.config.ts` başlangıç yapılandırmasını oluştur. | `npx nuxi@latest init` komutunun Nuxt 4.7.1 (`app/` dizin yapısı) kurduğu tespit edildi; tüm kural ve `routeRules` tanımları buna göre güncellendi. TypeScript `strict: true` aktif edildi. |
