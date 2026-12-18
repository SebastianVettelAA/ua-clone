<script setup lang="ts">
const { toasts, dismiss } = useToast()

const colorClasses = {
  success: 'border-emerald-700 bg-emerald-50 text-emerald-950',
  error: 'border-red-700 bg-red-50 text-red-950',
  warning: 'border-amber-600 bg-amber-50 text-amber-950',
  info: 'border-neutral-900 bg-white text-neutral-950',
}
</script>

<template>
  <Teleport to="body">
    <div class="fixed bottom-4 right-4 z-[60] flex w-80 max-w-[calc(100vw-2rem)] flex-col gap-2">
      <div
        v-for="item in toasts"
        :key="item.id"
        class="flex items-start justify-between gap-3 border-l-4 p-3 shadow-lg"
        :class="colorClasses[item.type]"
        role="status"
      >
        <div>
          <p class="text-xs font-bold">{{ item.title }}</p>
          <p v-if="item.description" class="mt-0.5 text-xs opacity-80">{{ item.description }}</p>
        </div>
        <button type="button" aria-label="Bildirimi kapat" @click="dismiss(item.id)">
          <AtomIcon name="close" :size="14" />
        </button>
      </div>
    </div>
  </Teleport>
</template>
