<script setup lang="ts">
export interface BreadcrumbItem {
  label: string
  to?: string
}

interface Props {
  items: BreadcrumbItem[]
}

defineProps<Props>()
</script>

<template>
  <nav aria-label="Sayfa yolu" class="flex flex-wrap items-center gap-1.5 text-xs text-neutral-500">
    <NuxtLink to="/" class="hover:text-neutral-950 hover:underline">
      Ana Sayfa
    </NuxtLink>
    <template v-for="(item, idx) in items" :key="`${item.label}-${idx}`">
      <AtomIcon name="chevron-right" :size="12" class="text-neutral-400" />
      <NuxtLink
        v-if="item.to && idx < items.length - 1"
        :to="item.to"
        class="hover:text-neutral-950 hover:underline"
      >
        {{ item.label }}
      </NuxtLink>
      <span v-else class="font-medium text-neutral-900">
        {{ item.label }}
      </span>
    </template>
  </nav>
</template>
