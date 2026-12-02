<script setup lang="ts">
import IconArrowUp from '~icons/tabler/arrow-up'

const visible = ref(false)

function onScroll() {
    visible.value = window.scrollY > 640
}

function scrollToTop() {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' })
}

onMounted(() => {
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
})

onBeforeUnmount(() => {
    window.removeEventListener('scroll', onScroll)
})
</script>

<template>
    <button
        v-show="visible"
        type="button"
        aria-label="回到顶部"
        class="motion-button fixed right-4 bottom-6 z-30 inline-flex size-11 items-center justify-center border border-default bg-default/95 text-muted shadow-sm outline-none transition-colors hover:bg-elevated hover:text-highlighted focus-visible:ring-2 focus-visible:ring-ring sm:right-6"
        @click="scrollToTop"
    >
        <IconArrowUp aria-hidden="true" class="size-5" />
    </button>
</template>
