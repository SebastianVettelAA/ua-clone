<script setup lang="ts">
interface Props {
  heightClass?: string
  widthClass?: string
  rounded?: boolean
}

withDefaults(defineProps<Props>(), {
  heightClass: 'h-4',
  widthClass: 'w-full',
  rounded: false,
})
</script>

<template>
  <div
    class="animate-pulse bg-neutral-200"
    :class="[heightClass, widthClass, rounded ? 'rounded-full' : '']"
    aria-hidden="true"
  />
</template>
