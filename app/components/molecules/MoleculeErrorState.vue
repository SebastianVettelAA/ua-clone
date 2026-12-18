<script setup lang="ts">
interface Props {
  title?: string
  message?: string
  retryLabel?: string
}

withDefaults(defineProps<Props>(), {
  title: 'Bir hata oluştu',
  message: 'Veriler şu anda yüklenemiyor. Lütfen tekrar deneyin.',
  retryLabel: 'Tekrar Dene',
})

const emit = defineEmits<{
  retry: []
}>()
</script>

<template>
  <div class="flex flex-col items-center justify-center border border-red-200 bg-red-50 px-6 py-10 text-center" role="alert">
    <p class="text-base font-bold text-red-900">{{ title }}</p>
    <p class="mt-1 max-w-md text-sm text-red-700">{{ message }}</p>
    <AtomButton variant="danger" size="sm" class="mt-4" @click="emit('retry')">
      {{ retryLabel }}
    </AtomButton>
  </div>
</template>
