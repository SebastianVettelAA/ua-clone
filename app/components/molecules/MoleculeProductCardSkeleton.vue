<script setup lang="ts">
interface Props {
  count?: number
}

withDefaults(defineProps<Props>(), {
  count: 4,
})
</script>

<template>
  <div class="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
    <div v-for="n in count" :key="n" class="space-y-3">
      <AtomSkeleton height-class="aspect-[4/5]" />
      <AtomSkeleton height-class="h-4" width-class="w-3/4" />
      <AtomSkeleton height-class="h-3" width-class="w-1/2" />
      <AtomSkeleton height-class="h-5" width-class="w-1/3" />
    </div>
  </div>
</template>
