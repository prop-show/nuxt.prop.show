<script setup lang="ts">
import IconCheck from '~icons/tabler/check'
import IconLink from '~icons/tabler/link'

const copied = ref(false)
const statusText = ref('')
let timer: ReturnType<typeof setTimeout> | undefined

async function copyCurrentUrl() {
    if (typeof window === 'undefined' || typeof navigator === 'undefined')
        return

    try {
        await navigator.clipboard.writeText(window.location.href)
        copied.value = true
        statusText.value = '已复制页面链接'
    }
    catch {
        copied.value = false
        statusText.value = '无法自动复制，请从地址栏复制链接'
    }

    clearTimeout(timer)
    timer = setTimeout(() => {
        copied.value = false
        statusText.value = ''
    }, 2200)
}

onBeforeUnmount(() => clearTimeout(timer))
</script>

<template>
    <span class="inline-flex items-center">
        <button
            type="button"
            class="motion-button inline-flex min-h-9 items-center gap-1.5 rounded-sm border border-transparent px-2.5 text-[13px] text-muted outline-none transition-colors hover:border-default hover:bg-elevated/70 hover:text-highlighted focus-visible:ring-2 focus-visible:ring-ring"
            :class="{ 'text-primary font-medium': copied }"
            :aria-label="copied ? '已复制当前页面链接' : '复制当前页面链接'"
            @click="copyCurrentUrl"
        >
            <component :is="copied ? IconCheck : IconLink" aria-hidden="true" class="size-3.5 shrink-0" />
            <span>{{ copied ? '已复制链接' : '复制链接' }}</span>
        </button>
        <span class="sr-only" role="status" aria-live="polite">{{ statusText }}</span>
    </span>
</template>
