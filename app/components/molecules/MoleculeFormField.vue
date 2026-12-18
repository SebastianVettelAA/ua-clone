<script setup lang="ts">
interface Props {
  id: string
  label: string
  error?: string
  hint?: string
  required?: boolean
}

withDefaults(defineProps<Props>(), {
  error: undefined,
  hint: undefined,
  required: false,
})
</script>

<template>
  <div class="w-full">
    <AtomLabel :for-id="id" :required="required">
      {{ label }}
    </AtomLabel>
    <slot :has-error="Boolean(error)" />
    <p v-if="error" class="mt-1 text-xs font-medium text-red-700" role="alert">
      {{ error }}
    </p>
    <p v-else-if="hint" class="mt-1 text-xs text-neutral-500">
      {{ hint }}
    </p>
  </div>
</template>
