<script setup lang="ts">
import type { StoreLocation } from '~/types'

const storesData: StoreLocation[] = [
  {
    id: 'store-1',
    name: 'UA Klon İstinyePark',
    city: 'İstanbul',
    district: 'Sarıyer',
    address: 'Pınar Mah. Katar Cad. No:11, Kat:1',
    phone: '0212 555 01 01',
    hours: '10:00 - 22:00',
    coordinates: { lat: 41.1107, lng: 29.0333 },
  },
  {
    id: 'store-2',
    name: 'UA Klon Zorlu Center',
    city: 'İstanbul',
    district: 'Beşiktaş',
    address: 'Levazım Mah. Koru Sok. No:2, Köprü Katı',
    phone: '0212 555 01 02',
    hours: '10:00 - 22:00',
    coordinates: { lat: 41.0668, lng: 29.0176 },
  },
  {
    id: 'store-3',
    name: 'UA Klon Bursa Korupark',
    city: 'Bursa',
    district: 'Osmangazi',
    address: 'Adnan Menderes Mah. Mudanya Yolu No:2',
    phone: '0224 555 01 03',
    hours: '10:00 - 22:00',
    coordinates: { lat: 40.2584, lng: 28.9839 },
  },
  {
    id: 'store-4',
    name: 'UA Klon Ankara Panora',
    city: 'Ankara',
    district: 'Çankaya',
    address: 'Oran Mah. Turan Güneş Bulv. No:182',
    phone: '0312 555 01 04',
    hours: '10:00 - 22:00',
    coordinates: { lat: 39.8495, lng: 32.8315 },
  },
  {
    id: 'store-5',
    name: 'UA Klon İzmir İstinyePark',
    city: 'İzmir',
    district: 'Balçova',
    address: 'Bahçelerarası Mah. Şehit Binbaşı Ali Resmi Tufan Cad.',
    phone: '0232 555 01 05',
    hours: '10:00 - 22:00',
    coordinates: { lat: 38.3992, lng: 27.0715 },
  },
  {
    id: 'store-6',
    name: 'UA Klon Antalya TerraCity',
    city: 'Antalya',
    district: 'Muratpaşa',
    address: 'Fener Mah. Tekelioğlu Cad. No:55',
    phone: '0242 555 01 06',
    hours: '10:00 - 22:00',
    coordinates: { lat: 36.8529, lng: 30.7568 },
  },
]

const selectedCity = ref('')
const cities = computed(() => ['Tümü', ...Array.from(new Set(storesData.map((s) => s.city)))])
const filteredStores = computed(() =>
  !selectedCity.value || selectedCity.value === 'Tümü'
    ? storesData
    : storesData.filter((s) => s.city === selectedCity.value)
)

useSeoMeta({
  title: 'Mağazalarımız | UA Klon',
  description: 'Türkiye genelindeki örnek mağaza konumları ve çalışma saatleri.',
  ogTitle: 'Mağazalarımız | UA Klon',
})
</script>

<template>
  <div class="mx-auto max-w-6xl space-y-8 px-4 py-12 lg:px-6">
    <MoleculeBreadcrumb :items="[{ label: 'Mağazalarımız' }]" />
    <div class="flex flex-wrap items-end justify-between gap-4">
      <div>
        <p class="text-xs font-bold uppercase tracking-widest text-neutral-500">Konumlar</p>
        <h1 class="mt-2 text-3xl font-black uppercase tracking-tight">Mağazalarımız</h1>
      </div>
      <div class="flex flex-wrap gap-2">
        <AtomTag
          v-for="city in cities"
          :key="city"
          :active="(selectedCity || 'Tümü') === city"
          @click="selectedCity = city"
        >
          {{ city }}
        </AtomTag>
      </div>
    </div>

    <div class="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
      <article
        v-for="store in filteredStores"
        :key="store.id"
        class="border border-neutral-200 p-5 transition-colors hover:border-neutral-950"
      >
        <div class="flex items-start gap-2">
          <AtomIcon name="map-pin" :size="18" class="mt-0.5 shrink-0 text-neutral-900" />
          <div>
            <h2 class="text-sm font-bold text-neutral-950">{{ store.name }}</h2>
            <p class="text-xs text-neutral-500">{{ store.district }}, {{ store.city }}</p>
          </div>
        </div>
        <p class="mt-3 text-xs leading-relaxed text-neutral-700">{{ store.address }}</p>
        <div class="mt-3 flex items-center justify-between text-xs text-neutral-500">
          <span>{{ store.phone }}</span>
          <span>{{ store.hours }}</span>
        </div>
      </article>
    </div>
  </div>
</template>
