<script setup lang="ts">
import IconX from '~icons/tabler/x'

const props = defineProps<{
    totalAll: number
    weeklyCount: number
    dispatchCount: number
    activeKind?: string
    resultCount: number
}>()

const tabs = computed(() => [
    { value: '', label: '全部', count: props.totalAll },
    { value: '周报', label: 'JS 周报', count: props.weeklyCount },
    { value: '快讯', label: '技术快讯', count: props.dispatchCount },
])
</script>

<template>
    <section v-if="weeklyCount > 0" aria-label="按类型筛选速报">
        <div class="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-b border-default">
            <div class="flex flex-wrap items-center gap-x-1 sm:gap-x-2">
                <SiteLink
                    v-for="(tab, index) in tabs"
                    :key="tab.label"
                    preserve-scroll
                    :to="tab.value ? { path: '/news', query: { kind: tab.value } } : '/news'"
                    :aria-current="(activeKind || '') === tab.value ? 'true' : undefined"
                    class="relative -mb-px inline-flex min-h-11 items-center gap-1.5 px-2.5 text-sm outline-none transition-colors first:pl-0 focus-visible:ring-2 focus-visible:ring-ring"
                    :class="(activeKind || '') === tab.value ? 'font-bold text-highlighted' : 'text-muted hover:text-highlighted'"
                >
                    <span>{{ tab.label }}</span>
                    <span class="font-mono text-xs tabular-nums" :class="(activeKind || '') === tab.value ? 'text-highlighted/70' : 'text-muted/70'">{{ tab.count }}</span>
                    <span
                        v-if="(activeKind || '') === tab.value"
                        class="pointer-events-none absolute bottom-0 h-[3px] bg-primary"
                        :class="index === 0 ? 'right-2.5 left-0' : 'inset-x-2.5'"
                        aria-hidden="true"
                    />
                </SiteLink>
            </div>

            <SiteLink
                v-if="activeKind && resultCount"
                preserve-scroll
                to="/news"
                class="inline-flex min-h-11 items-center gap-1 text-[13px] text-muted outline-none transition-colors hover:text-highlighted focus-visible:ring-2 focus-visible:ring-ring"
            >
                <IconX aria-hidden="true" class="size-3.5" />
                清除筛选
            </SiteLink>
        </div>
    </section>
</template>
