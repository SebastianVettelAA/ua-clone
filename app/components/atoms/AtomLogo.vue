<script setup lang="ts">
interface Props {
  inverted?: boolean
}

withDefaults(defineProps<Props>(), {
  inverted: false,
})
</script>

<template>
  <span
    class="inline-flex items-center gap-2 font-black uppercase tracking-widest select-none"
    :class="inverted ? 'text-white' : 'text-neutral-950'"
  >
    <svg
      width="26"
      height="26"
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
    >
      <rect
        x="2"
        y="2"
        width="28"
        height="28"
        rx="6"
        :fill="inverted ? '#ffffff' : '#0a0a0a'"
      />
      <path
        d="M9 10h4v8a3 3 0 0 0 6 0v-8h4v8a7 7 0 0 1-14 0v-8Z"
        :fill="inverted ? '#0a0a0a' : '#ffffff'"
      />
    </svg>
    <span class="text-sm tracking-[0.2em]">UA KLON</span>
  </span>
</template>
