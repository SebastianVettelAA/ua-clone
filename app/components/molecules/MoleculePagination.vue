<script setup lang="ts">
interface Props {
  page: number
  totalPages: number
}

const props = defineProps<Props>()

const emit = defineEmits<{
  change: [page: number]
}>()

const visiblePages = computed(() => {
  const start = Math.max(1, props.page - 2)
  const end = Math.min(props.totalPages, start + 4)
  const pages: number[] = []
  for (let i = start; i <= end; i++) {
    pages.push(i)
  }
  return pages
})
</script>

<template>
  <nav v-if="totalPages > 1" aria-label="Sayfalama" class="mt-8 flex items-center justify-center gap-1.5">
    <AtomButton
      variant="outline"
      size="sm"
      :disabled="page <= 1"
      @click="emit('change', page - 1)"
    >
      <AtomIcon name="chevron-left" :size="14" />
    </AtomButton>
    <AtomButton
      v-for="p in visiblePages"
      :key="p"
      :variant="p === page ? 'primary' : 'outline'"
      size="sm"
      @click="emit('change', p)"
    >
      {{ p }}
    </AtomButton>
    <AtomButton
      variant="outline"
      size="sm"
      :disabled="page >= totalPages"
      @click="emit('change', page + 1)"
    >
      <AtomIcon name="chevron-right" :size="14" />
    </AtomButton>
  </nav>
</template>
