<script setup lang="ts">
interface Props {
  title: string
  description?: string
  actionLabel?: string
  actionTo?: string
}

withDefaults(defineProps<Props>(), {
  description: undefined,
  actionLabel: undefined,
  actionTo: undefined,
})

const emit = defineEmits<{
  action: []
}>()
</script>

<template>
  <div class="flex flex-col items-center justify-center border border-dashed border-neutral-300 bg-neutral-50 px-6 py-14 text-center">
    <p class="text-base font-bold text-neutral-950">{{ title }}</p>
    <p v-if="description" class="mt-1.5 max-w-md text-sm text-neutral-600">
      {{ description }}
    </p>
    <div v-if="actionLabel" class="mt-5">
      <NuxtLink v-if="actionTo" :to="actionTo">
        <AtomButton variant="primary" size="sm">{{ actionLabel }}</AtomButton>
      </NuxtLink>
      <AtomButton v-else variant="primary" size="sm" @click="emit('action')">
        {{ actionLabel }}
      </AtomButton>
    </div>
  </div>
</template>
