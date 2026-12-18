<script setup lang="ts">
import type { Collection, Gender, ProductQueryParams, ProductSortOption, SportType } from '~/types'
import type { SidebarCategoryLink } from '~/utils/categoryTree'

interface Props {
  modelValue: ProductQueryParams
  collections: Collection[]
  categoryHeading?: string
  categoryHeadingTo?: string
  categoryLinks?: SidebarCategoryLink[]
  activeSearch?: string
}

const props = withDefaults(defineProps<Props>(), {
  categoryHeading: '',
  categoryHeadingTo: '',
  categoryLinks: () => [],
  activeSearch: '',
})

const emit = defineEmits<{
  'update:modelValue': [value: ProductQueryParams]
  reset: []
}>()

const openSections = ref<Record<string, boolean>>({
  categories: true,
  color: false,
  size: false,
  gender: false,
  sport: false,
  collection: false,
  price: false,
})

function toggleSection(key: string): void {
  openSections.value[key] = !openSections.value[key]
}

const sortOptions = [
  { value: 'featured', label: 'Öne Çıkanlar' },
  { value: 'price-asc', label: 'Fiyat: Artan' },
  { value: 'price-desc', label: 'Fiyat: Azalan' },
  { value: 'newest', label: 'En Yeniler' },
  { value: 'rating-desc', label: 'En Yüksek Puan' },
]

const sizeOptions = ['XS', 'S', 'M', 'L', 'XL', '39', '40', '41', '42', '43', '44']

const colorOptions = [
  { label: 'Siyah', hex: '#111111' },
  { label: 'Beyaz', hex: '#f5f5f5' },
  { label: 'Gri', hex: '#6b7280' },
  { label: 'Lacivert', hex: '#1e3a5f' },
  { label: 'Kırmızı', hex: '#b91c1c' },
  { label: 'Mavi', hex: '#2563eb' },
]

const genderOptions: { value: Gender; label: string }[] = [
  { value: 'men', label: 'Erkek' },
  { value: 'women', label: 'Kadın' },
  { value: 'kids', label: 'Çocuk' },
  { value: 'unisex', label: 'Unisex' },
]

const sportOptions: { value: SportType; label: string }[] = [
  { value: 'running', label: 'Koşu' },
  { value: 'training', label: 'Antrenman' },
  { value: 'basketball', label: 'Basketbol' },
  { value: 'sportstyle', label: 'Günlük' },
  { value: 'outdoor', label: 'Outdoor' },
  { value: 'football', label: 'Futbol' },
  { value: 'golf', label: 'Golf' },
]

const priceRanges: { label: string; min?: number; max?: number }[] = [
  { label: '2.000 TL ve altı', max: 2000 },
  { label: '2.000 TL - 4.000 TL', min: 2000, max: 4000 },
  { label: '4.000 TL ve üzeri', min: 4000 },
]

function patch(partial: Partial<ProductQueryParams>): void {
  emit('update:modelValue', { ...props.modelValue, ...partial, page: 1 })
}

function isPriceRangeActive(range: { min?: number; max?: number }): boolean {
  return props.modelValue.minPrice === range.min && props.modelValue.maxPrice === range.max
}
</script>

<template>
  <aside class="space-y-2 text-sm text-neutral-900">
    <div class="flex items-center justify-between pb-3">
      <h2 class="text-xs font-extrabold uppercase tracking-wider text-neutral-950">
        Filtreler
      </h2>
      <button
        type="button"
        class="text-xs font-medium text-neutral-500 underline hover:text-neutral-950"
        @click="emit('reset')"
      >
        Temizle
      </button>
    </div>

    <div class="border-b border-neutral-200 pb-4">
      <AtomLabel for-id="sort-select">Sıralama</AtomLabel>
      <AtomSelect
        id="sort-select"
        :model-value="modelValue.sort || 'featured'"
        :options="sortOptions"
        @update:model-value="patch({ sort: $event as ProductSortOption })"
      />
    </div>

    <div v-if="categoryLinks.length > 0" class="border-b border-neutral-200 py-3">
      <button
        type="button"
        class="flex w-full items-center justify-between py-1 text-left text-[13px] font-bold text-neutral-950"
        @click="toggleSection('categories')"
      >
        <span>Kategoriler</span>
        <AtomIcon
          name="chevron-down"
          :size="16"
          class="transition-transform duration-150"
          :class="openSections.categories ? 'rotate-180' : ''"
        />
      </button>

      <div v-show="openSections.categories" class="mt-3 space-y-2.5 pl-1">
        <NuxtLink
          v-if="categoryHeading"
          :to="categoryHeadingTo || '#'"
          class="inline-block border-b border-neutral-950 pb-0.5 text-[13px] font-bold text-neutral-950"
        >
          {{ categoryHeading }}
        </NuxtLink>

        <ul class="space-y-2 pl-4">
          <li v-for="link in categoryLinks" :key="link.label">
            <NuxtLink
              :to="link.to"
              class="block text-[13px] transition-colors hover:text-neutral-950"
              :class="activeSearch && link.query === activeSearch ? 'font-bold text-neutral-950 underline' : 'text-neutral-600'"
            >
              {{ link.label }}
            </NuxtLink>
          </li>
        </ul>
      </div>
    </div>

    <div class="border-b border-neutral-200 py-3">
      <button
        type="button"
        class="flex w-full items-center justify-between py-1 text-left text-[13px] font-bold text-neutral-950"
        @click="toggleSection('color')"
      >
        <span>Renk</span>
        <AtomIcon
          name="chevron-down"
          :size="16"
          class="transition-transform duration-150"
          :class="openSections.color ? 'rotate-180' : ''"
        />
      </button>

      <div v-show="openSections.color" class="mt-3 grid grid-cols-2 gap-2">
        <button
          v-for="color in colorOptions"
          :key="color.label"
          type="button"
          class="flex items-center gap-2 rounded px-1.5 py-1 text-left text-xs transition-colors hover:bg-neutral-100"
          @click="patch({ search: modelValue.search === color.label ? undefined : color.label })"
        >
          <span
            class="inline-block h-4 w-4 shrink-0 rounded-full border border-neutral-300"
            :style="{ backgroundColor: color.hex }"
          />
          <span :class="modelValue.search === color.label ? 'font-bold text-neutral-950' : 'text-neutral-700'">
            {{ color.label }}
          </span>
        </button>
      </div>
    </div>

    <div class="border-b border-neutral-200 py-3">
      <button
        type="button"
        class="flex w-full items-center justify-between py-1 text-left text-[13px] font-bold text-neutral-950"
        @click="toggleSection('size')"
      >
        <span>Beden</span>
        <AtomIcon
          name="chevron-down"
          :size="16"
          class="transition-transform duration-150"
          :class="openSections.size ? 'rotate-180' : ''"
        />
      </button>

      <div v-show="openSections.size" class="mt-3 flex flex-wrap gap-1.5">
        <AtomTag
          v-for="size in sizeOptions"
          :key="size"
          :active="modelValue.size === size"
          @click="patch({ size: modelValue.size === size ? undefined : size })"
        >
          {{ size }}
        </AtomTag>
      </div>
    </div>

    <div class="border-b border-neutral-200 py-3">
      <button
        type="button"
        class="flex w-full items-center justify-between py-1 text-left text-[13px] font-bold text-neutral-950"
        @click="toggleSection('gender')"
      >
        <span>Cinsiyet</span>
        <AtomIcon
          name="chevron-down"
          :size="16"
          class="transition-transform duration-150"
          :class="openSections.gender ? 'rotate-180' : ''"
        />
      </button>

      <div v-show="openSections.gender" class="mt-3 space-y-2">
        <AtomCheckbox
          v-for="item in genderOptions"
          :key="item.value"
          :model-value="modelValue.gender === item.value"
          :label="item.label"
          @update:model-value="patch({ gender: $event ? item.value : undefined })"
        />
      </div>
    </div>

    <div class="border-b border-neutral-200 py-3">
      <button
        type="button"
        class="flex w-full items-center justify-between py-1 text-left text-[13px] font-bold text-neutral-950"
        @click="toggleSection('sport')"
      >
        <span>Spor</span>
        <AtomIcon
          name="chevron-down"
          :size="16"
          class="transition-transform duration-150"
          :class="openSections.sport ? 'rotate-180' : ''"
        />
      </button>

      <div v-show="openSections.sport" class="mt-3 space-y-2">
        <AtomCheckbox
          v-for="item in sportOptions"
          :key="item.value"
          :model-value="modelValue.sport === item.value"
          :label="item.label"
          @update:model-value="patch({ sport: $event ? item.value : undefined })"
        />
      </div>
    </div>

    <div class="border-b border-neutral-200 py-3">
      <button
        type="button"
        class="flex w-full items-center justify-between py-1 text-left text-[13px] font-bold text-neutral-950"
        @click="toggleSection('collection')"
      >
        <span>Koleksiyon / Seri</span>
        <AtomIcon
          name="chevron-down"
          :size="16"
          class="transition-transform duration-150"
          :class="openSections.collection ? 'rotate-180' : ''"
        />
      </button>

      <div v-show="openSections.collection" class="mt-3 space-y-2">
        <AtomCheckbox
          v-for="col in collections"
          :key="col.slug"
          :model-value="modelValue.collection === col.slug"
          :label="col.name"
          @update:model-value="patch({ collection: $event ? col.slug : undefined })"
        />
      </div>
    </div>

    <div class="border-b border-neutral-200 py-3">
      <button
        type="button"
        class="flex w-full items-center justify-between py-1 text-left text-[13px] font-bold text-neutral-950"
        @click="toggleSection('price')"
      >
        <span>Fiyat</span>
        <AtomIcon
          name="chevron-down"
          :size="16"
          class="transition-transform duration-150"
          :class="openSections.price ? 'rotate-180' : ''"
        />
      </button>

      <div v-show="openSections.price" class="mt-3 space-y-2">
        <AtomCheckbox
          v-for="range in priceRanges"
          :key="range.label"
          :model-value="isPriceRangeActive(range)"
          :label="range.label"
          @update:model-value="patch($event ? { minPrice: range.min, maxPrice: range.max } : { minPrice: undefined, maxPrice: undefined })"
        />
      </div>
    </div>

    <div class="pt-3">
      <AtomCheckbox
        :model-value="Boolean(modelValue.outlet)"
        label="Sadece İndirimli (Outlet)"
        @update:model-value="patch({ outlet: $event || undefined })"
      />
    </div>
  </aside>
</template>
