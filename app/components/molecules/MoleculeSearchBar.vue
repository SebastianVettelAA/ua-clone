<script setup lang="ts">
interface Props {
  modelValue: string
  placeholder?: string
  loading?: boolean
}

withDefaults(defineProps<Props>(), {
  placeholder: 'Ürün, koleksiyon veya kategori ara...',
  loading: false,
})

const emit = defineEmits<{
  'update:modelValue': [value: string]
  submit: [query: string]
  focus: []
}>()

function onSubmit(event: Event): void {
  event.preventDefault()
  const form = event.target as HTMLFormElement
  const input = form.querySelector('input')
  emit('submit', input ? input.value.trim() : '')
}
</script>

<template>
  <form class="relative flex w-full items-center" role="search" @submit="onSubmit">
    <AtomInput
      :model-value="modelValue"
      type="search"
      :placeholder="placeholder"
      class="pr-11"
      @update:model-value="emit('update:modelValue', $event)"
      @focus="emit('focus')"
    />
    <button
      type="submit"
      aria-label="Ara"
      class="absolute right-0 flex h-full w-10 items-center justify-center text-neutral-700 hover:text-neutral-950"
    >
      <AtomSpinner v-if="loading" size="sm" />
      <AtomIcon v-else name="search" :size="18" />
    </button>
  </form>
</template>
