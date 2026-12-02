<script setup lang="ts">
const props = withDefaults(defineProps<{
    tags?: string[]
    /** 只显示前 N 个（归档行用）。 */
    limit?: number
    /** sm = 卡片行内，md = 区块/详情页。 */
    size?: 'sm' | 'md'
    /** 提供归档路径（如 /videos）时渲染为可筛选标签链接；未提供时保持静态标签，避免嵌套链接。 */
    linkBase?: string
}>(), {
    size: 'sm',
})

const visible = computed(() => props.limit ? (props.tags || []).slice(0, props.limit) : props.tags)
</script>

<template>
    <div v-if="visible?.length" class="flex flex-wrap gap-2">
        <template v-for="tag in visible" :key="tag">
            <SiteLink
                v-if="linkBase"
                :to="{ path: linkBase, query: { tag } }"
                class="inline-flex items-center rounded-sm border border-default bg-elevated/70 text-toned outline-none transition-colors hover:border-accented hover:bg-elevated hover:text-highlighted focus-visible:ring-2 focus-visible:ring-ring"
                :class="size === 'md' ? 'min-h-8 px-2.5 py-1 text-sm' : 'px-2 py-0.5 text-[13px]'"
            >
                # {{ tag }}
            </SiteLink>
            <span
                v-else
                class="rounded-sm border border-default bg-elevated/70 text-toned"
                :class="size === 'md' ? 'px-2.5 py-1 text-sm' : 'px-2 py-0.5 text-[13px]'"
            >
                {{ tag }}
            </span>
        </template>
    </div>
</template>
