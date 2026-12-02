<script setup lang="ts">
const progress = ref(0)
const visible = ref(false)

function updateProgress() {
    const doc = document.documentElement
    const scrollable = doc.scrollHeight - window.innerHeight
    if (scrollable <= 240) {
        visible.value = false
        progress.value = 0
        return
    }
    const ratio = Math.min(1, Math.max(0, window.scrollY / scrollable))
    progress.value = ratio
    visible.value = window.scrollY > 80
}

onMounted(() => {
    updateProgress()
    window.addEventListener('scroll', updateProgress, { passive: true })
    window.addEventListener('resize', updateProgress, { passive: true })
})

onBeforeUnmount(() => {
    window.removeEventListener('scroll', updateProgress)
    window.removeEventListener('resize', updateProgress)
})
</script>

<template>
    <div
        v-show="visible"
        aria-hidden="true"
        class="pointer-events-none fixed inset-x-0 top-0 z-40 h-0.5 bg-transparent"
    >
        <div
            class="h-full origin-left bg-primary"
            :style="{ transform: `scaleX(${progress})` }"
        />
    </div>
</template>
