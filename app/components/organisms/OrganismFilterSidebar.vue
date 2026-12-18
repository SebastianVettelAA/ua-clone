<script setup lang="ts">
import type { Collection, ProductQueryParams, ProductSortOption } from '~/types'

interface Props {
  modelValue: ProductQueryParams
  collections: Collection[]
}

const props = defineProps<Props>()
const emit = defineEmits<{
  'update:modelValue': [value: ProductQueryParams]
  reset: []
}>()

const sortOptions = [
  { value: 'featured', label: 'Öne Çıkanlar' },
  { value: 'price-asc', label: 'Fiyat: Artan' },
  { value: 'price-desc', label: 'Fiyat: Azalan' },
  { value: 'newest', label: 'En Yeniler' },
  { value: 'rating-desc', label: 'En Yüksek Puan' },
]

const sizeOptions = ['XS', 'S', 'M', 'L', 'XL', '39', '40', '41', '42', '43', '44']

function patch(partial: Partial<ProductQueryParams>): void {
  emit('update:modelValue', { ...props.modelValue, ...partial, page: 1 })
}
</script>

<template>
  <aside class="space-y-6">
    <div class="flex items-center justify-between">
      <h2 class="text-sm font-black uppercase tracking-wider text-neutral-950">Filtreler</h2>
      <button
        type="button"
        class="text-xs font-medium text-neutral-500 underline hover:text-neutral-950"
        @click="emit('reset')"
      >
        Temizle
      </button>
    </div>

    <div>
      <AtomLabel for-id="sort-select">Sıralama</AtomLabel>
      <AtomSelect
        id="sort-select"
        :model-value="modelValue.sort || 'featured'"
        :options="sortOptions"
        @update:model-value="patch({ sort: $event as ProductSortOption })"
      />
    </div>

    <div>
      <AtomLabel>Koleksiyon / Seri</AtomLabel>
      <div class="space-y-2">
        <AtomCheckbox
          v-for="col in collections"
          :key="col.slug"
          :model-value="modelValue.collection === col.slug"
          :label="col.name"
          @update:model-value="patch({ collection: $event ? col.slug : undefined })"
        />
      </div>
    </div>

    <div>
      <AtomLabel>Beden</AtomLabel>
      <div class="flex flex-wrap gap-1.5">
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

    <div>
      <AtomCheckbox
        :model-value="Boolean(modelValue.outlet)"
        label="Sadece İndirimli (Outlet)"
        @update:model-value="patch({ outlet: $event || undefined })"
      />
    </div>
  </aside>
</template>
