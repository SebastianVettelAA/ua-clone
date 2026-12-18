<script setup lang="ts">
import type { Banner } from '~/types'

interface Props {
  banners: Banner[]
}

const props = defineProps<Props>()
const activeIndex = ref(0)

const activeBanner = computed(() => props.banners[activeIndex.value] ?? null)

function next(): void {
  if (props.banners.length === 0) return
  activeIndex.value = (activeIndex.value + 1) % props.banners.length
}

function prev(): void {
  if (props.banners.length === 0) return
  activeIndex.value = (activeIndex.value - 1 + props.banners.length) % props.banners.length
}
</script>

<template>
  <section v-if="activeBanner" class="relative overflow-hidden bg-neutral-950 text-white">
    <div class="relative aspect-[16/9] max-h-[540px] w-full md:aspect-[21/9]">
      <img
        :src="activeBanner.imageUrl"
        :alt="activeBanner.title"
        class="h-full w-full object-cover opacity-75"
      >
      <div class="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
      <div class="absolute inset-0 mx-auto flex max-w-7xl flex-col justify-end px-6 pb-10 lg:px-10 lg:pb-14">
        <p class="text-xs font-bold uppercase tracking-[0.25em] text-neutral-300">
          Yeni Sezon
        </p>
        <h1 class="mt-2 max-w-2xl text-3xl font-black uppercase tracking-tight md:text-5xl">
          {{ activeBanner.title }}
        </h1>
        <p class="mt-3 max-w-xl text-sm text-neutral-200 md:text-base">
          {{ activeBanner.subtitle }}
        </p>
        <div class="mt-6">
          <NuxtLink :to="activeBanner.ctaUrl">
            <AtomButton variant="secondary" size="lg">
              {{ activeBanner.ctaLabel }}
              <AtomIcon name="arrow-right" :size="16" />
            </AtomButton>
          </NuxtLink>
        </div>
      </div>
    </div>

    <button
      v-if="banners.length > 1"
      type="button"
      aria-label="Önceki banner"
      class="absolute left-3 top-1/2 -translate-y-1/2 bg-black/50 p-2 text-white hover:bg-black/80"
      @click="prev"
    >
      <AtomIcon name="chevron-left" :size="20" />
    </button>
    <button
      v-if="banners.length > 1"
      type="button"
      aria-label="Sonraki banner"
      class="absolute right-3 top-1/2 -translate-y-1/2 bg-black/50 p-2 text-white hover:bg-black/80"
      @click="next"
    >
      <AtomIcon name="chevron-right" :size="20" />
    </button>

    <div v-if="banners.length > 1" class="absolute bottom-4 right-6 flex gap-2">
      <button
        v-for="(banner, idx) in banners"
        :key="banner.id"
        type="button"
        :aria-label="`Slayt ${idx + 1}`"
        class="h-1.5 transition-all"
        :class="idx === activeIndex ? 'w-8 bg-white' : 'w-3 bg-white/40'"
        @click="activeIndex = idx"
      />
    </div>
  </section>
</template>
