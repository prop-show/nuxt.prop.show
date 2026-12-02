<script setup lang="ts">
import { useRouter } from '@void/vue'
import IconChevronDown from '~icons/tabler/chevron-down'
import IconTag from '~icons/tabler/tag'
import IconX from '~icons/tabler/x'
import { resolveLink } from '@/navigation'

const props = defineProps<{
    categories: string[]
    categoryCounts: Record<string, number>
    videoTotal: number
    tags: { name: string, count: number }[]
    activeCategory?: string
    activeTag?: string
    resultCount: number
    seriesCount: number
}>()

const router = useRouter()

/** 选完标签后列表保持展开：重挂载时从当前标签恢复，手动开合的意图也能留住。 */
const tagsOpen = ref(!!props.activeTag)
const focusKey = 'videos:tag-focus'

onMounted(() => {
    const pending = sessionStorage.getItem(focusKey)
    if (!pending)
        return

    sessionStorage.removeItem(focusKey)
    const target = pending === 'none'
        ? document.querySelector<HTMLElement>('[data-tag-toggle]')
        : document.querySelector<HTMLElement>(`[data-tag="${CSS.escape(pending)}"]`)
    target?.focus()
})

function filterLink(type: 'category' | 'tag', value?: string) {
    const query: Record<string, string> = {}
    const category = type === 'category' ? value : props.activeCategory
    const tag = type === 'tag' ? value : props.activeTag

    if (category)
        query.category = category
    if (tag)
        query.tag = tag

    return Object.keys(query).length ? { path: '/videos', query } : '/videos'
}

function applyFilter(type: 'category' | 'tag', value?: string) {
    if (type === 'tag') {
        tagsOpen.value = true
        // 列表会重挂载，焦点靠一次性的会话记录转回来（无值表示清空，回到展开按钮）。
        sessionStorage.setItem(focusKey, value || 'none')
    }

    return router.visit(resolveLink(filterLink(type, value)), { preserveScroll: true })
}
</script>

<template>
    <section aria-label="视频筛选">
        <SiteLink
            to="/series/yisi"
            class="studio-card group mb-6 flex flex-wrap items-center justify-between gap-x-4 gap-y-1.5 px-5 py-3.5 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
            <span class="flex flex-wrap items-center gap-x-3 gap-y-1">
                <span class="inline-flex items-center gap-2 text-[13px] text-muted">
                    <span class="inline-block size-2 rounded-xs bg-primary ring-1 ring-black/15 dark:ring-0" aria-hidden="true" />
                    专题实战系列
                </span>
                <span class="min-w-0 font-bold text-highlighted transition-colors group-hover:text-primary">
                    乙巳：从零构建完整产品
                </span>
            </span>
            <span class="whitespace-nowrap font-mono text-[13px] tabular-nums text-muted transition-colors group-hover:text-highlighted">{{ seriesCount }} 集 →</span>
        </SiteLink>

        <div class="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-b border-default">
            <div class="flex flex-wrap items-center gap-x-1 sm:gap-x-2" role="group" aria-label="按分类筛选">
                <button
                    type="button"
                    class="relative -mb-px inline-flex min-h-11 items-center gap-1.5 px-2.5 text-sm outline-none transition-colors first:pl-0 focus-visible:ring-2 focus-visible:ring-ring"
                    :aria-pressed="!activeCategory"
                    :class="!activeCategory ? 'font-bold text-highlighted' : 'text-muted hover:text-highlighted'"
                    @click="applyFilter('category')"
                >
                    <span>全部</span>
                    <span class="font-mono text-xs tabular-nums" :class="!activeCategory ? 'text-highlighted/70' : 'text-muted/70'">{{ videoTotal }}</span>
                    <span v-if="!activeCategory" class="pointer-events-none absolute right-2.5 bottom-0 left-0 h-[3px] bg-primary" aria-hidden="true" />
                </button>

                <button
                    v-for="category in categories"
                    :key="category"
                    type="button"
                    class="relative -mb-px inline-flex min-h-11 items-center gap-1.5 px-2.5 text-sm outline-none transition-colors focus-visible:ring-2 focus-visible:ring-ring"
                    :aria-pressed="category === activeCategory"
                    :class="category === activeCategory ? 'font-bold text-highlighted' : 'text-muted hover:text-highlighted'"
                    @click="applyFilter('category', category === activeCategory ? undefined : category)"
                >
                    <span>{{ category }}</span>
                    <span class="font-mono text-xs tabular-nums" :class="category === activeCategory ? 'text-highlighted/70' : 'text-muted/70'">{{ categoryCounts[category] ?? 0 }}</span>
                    <span v-if="category === activeCategory" class="pointer-events-none absolute inset-x-2.5 bottom-0 h-[3px] bg-primary" aria-hidden="true" />
                </button>
            </div>

            <div class="flex items-center gap-x-3">
                <SiteLink
                    v-if="(activeCategory || activeTag) && resultCount"
                    preserve-scroll
                    to="/videos"
                    class="inline-flex min-h-11 items-center gap-1 text-[13px] text-muted outline-none transition-colors hover:text-highlighted focus-visible:ring-2 focus-visible:ring-ring"
                >
                    <IconX aria-hidden="true" class="size-3.5" />
                    清除筛选
                </SiteLink>

                <button
                    type="button"
                    data-tag-toggle
                    :aria-expanded="tagsOpen"
                    aria-controls="video-tag-tray"
                    class="inline-flex min-h-11 items-center gap-2 px-1 text-sm outline-none transition-colors hover:text-highlighted focus-visible:ring-2 focus-visible:ring-ring"
                    :class="tagsOpen || activeTag ? 'font-medium text-highlighted' : 'text-muted'"
                    @click="tagsOpen = !tagsOpen"
                >
                    <IconTag aria-hidden="true" class="size-4" />
                    <span>标签</span>
                    <span v-if="activeTag" class="rounded-xs bg-primary px-1.5 py-0.5 text-xs font-bold text-primary-foreground">{{ activeTag }}</span>
                    <IconChevronDown aria-hidden="true" class="size-4 transition-transform" :class="tagsOpen ? 'rotate-180' : ''" />
                </button>
            </div>
        </div>

        <div
            v-if="tagsOpen"
            id="video-tag-tray"
            class="ch-panel mt-3 p-4 sm:p-5"
        >
            <div class="flex flex-wrap items-center gap-2" role="group" aria-label="按标签筛选">
                <button
                    type="button"
                    class="motion-button inline-flex min-h-10 items-center rounded-sm border px-3 text-[13px] outline-none transition-colors focus-visible:ring-2 focus-visible:ring-ring"
                    :aria-pressed="!activeTag"
                    :class="!activeTag ? 'border-transparent bg-primary font-semibold text-primary-foreground' : 'border-default bg-elevated/60 text-toned hover:border-accented hover:text-highlighted'"
                    @click="applyFilter('tag')"
                >
                    全部标签
                </button>
                <button
                    v-for="tag in tags"
                    :key="tag.name"
                    type="button"
                    :data-tag="tag.name"
                    :disabled="!tag.count && tag.name !== activeTag"
                    class="motion-button inline-flex min-h-10 items-center gap-1.5 rounded-sm border px-3 text-[13px] outline-none transition-colors focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-35"
                    :aria-pressed="tag.name === activeTag"
                    :class="tag.name === activeTag ? 'border-transparent bg-primary font-semibold text-primary-foreground' : 'border-default bg-elevated/60 text-toned hover:border-accented hover:text-highlighted'"
                    @click="applyFilter('tag', tag.name === activeTag ? undefined : tag.name)"
                >
                    <span>{{ tag.name }}</span>
                    <span class="font-mono text-xs tabular-nums" :class="tag.name === activeTag ? 'text-black/70' : 'text-muted'">{{ tag.count }}</span>
                    <IconX v-if="tag.name === activeTag" aria-hidden="true" class="size-3.5" />
                </button>
            </div>
        </div>
    </section>
</template>
