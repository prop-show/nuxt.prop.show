<script setup lang="ts">
import type { SearchFilterOption, SearchItem } from '@/utils/search'
import { useRouter } from '@void/vue'
import {
    DialogClose,
    DialogContent,
    DialogDescription,
    DialogOverlay,
    DialogPortal,
    DialogRoot,
    DialogTitle,
} from 'reka-ui'
import IconArrowRight from '~icons/tabler/arrow-right'
import IconBook2 from '~icons/tabler/book-2'
import IconCode from '~icons/tabler/code'
import IconNews from '~icons/tabler/news'
import IconPlayerPlay from '~icons/tabler/player-play'
import IconSearch from '~icons/tabler/search'
import IconX from '~icons/tabler/x'
import { searchFilters, searchItems, searchKindLabel } from '@/utils/search'

const router = useRouter()

const open = ref(false)
const query = ref('')
const activeFilter = ref<SearchFilterOption['value']>('all')
const activeIndex = ref(0)
const loading = ref(false)
const loadError = ref(false)
const closingForNav = ref(false)
const indexItems = shallowRef<SearchItem[]>([])
const inputRef = ref<HTMLInputElement | null>(null)
const listRef = ref<HTMLElement | null>(null)

const isMac = ref(true)

async function ensureIndex() {
    if (indexItems.value.length || loading.value)
        return
    loading.value = true
    loadError.value = false
    try {
        const response = await fetch('/api/search.json')
        if (!response.ok)
            throw new Error(`HTTP ${response.status}`)
        const data = await response.json() as { items?: SearchItem[] }
        indexItems.value = data.items ?? []
    }
    catch {
        loadError.value = true
    }
    finally {
        loading.value = false
    }
}

const hasQuery = computed(() => query.value.trim().length > 0)

const allMatches = computed(() => searchItems(indexItems.value, query.value, 'all'))

const filterCounts = computed(() => {
    const counts: Record<SearchFilterOption['value'], number> = {
        all: allMatches.value.length,
        video: 0,
        news: 0,
        work: 0,
    }
    for (const item of allMatches.value) {
        if (item.kind === 'video' || item.kind === 'series')
            counts.video++
        else if (item.kind === 'news')
            counts.news++
        else if (item.kind === 'work')
            counts.work++
    }
    return counts
})

const quickItems = computed(() => {
    const series = indexItems.value.find(item => item.kind === 'series')
    const latestVideo = indexItems.value.find(item => item.kind === 'video')
    const latestWeekly = indexItems.value.find(item => item.kind === 'news' && item.badge === '周报')
        ?? indexItems.value.find(item => item.kind === 'news')
    const latestWork = indexItems.value.find(item => item.kind === 'work')
    return [latestVideo, series, latestWeekly, latestWork].filter((item): item is SearchItem => Boolean(item))
})

const displayedItems = computed(() => {
    if (!hasQuery.value && activeFilter.value === 'all')
        return quickItems.value
    return searchItems(indexItems.value, query.value, activeFilter.value).slice(0, 24)
})

function kindIcon(kind: SearchItem['kind']) {
    if (kind === 'series')
        return IconBook2
    if (kind === 'news')
        return IconNews
    if (kind === 'work')
        return IconCode
    return IconPlayerPlay
}

function openSearch() {
    open.value = true
    ensureIndex()
}

function selectItem(item: SearchItem) {
    closingForNav.value = true
    inputRef.value?.blur()
    open.value = false
    router.visit(item.path)
}

function onCloseAutoFocus(event: Event) {
    if (closingForNav.value) {
        event.preventDefault()
        closingForNav.value = false
    }
}

function onInputKeydown(event: KeyboardEvent) {
    const total = displayedItems.value.length
    if (!total)
        return

    if (event.key === 'ArrowDown') {
        event.preventDefault()
        activeIndex.value = (activeIndex.value + 1) % total
        scrollActiveIntoView()
    }
    else if (event.key === 'ArrowUp') {
        event.preventDefault()
        activeIndex.value = (activeIndex.value - 1 + total) % total
        scrollActiveIntoView()
    }
    else if (event.key === 'Enter') {
        const target = displayedItems.value[activeIndex.value]
        if (target) {
            event.preventDefault()
            event.stopPropagation()
            selectItem(target)
        }
    }
}

function scrollActiveIntoView() {
    nextTick(() => {
        const active = listRef.value?.querySelector<HTMLElement>('[data-active="true"]')
        active?.scrollIntoView({ block: 'nearest' })
    })
}

watch([query, activeFilter], () => {
    activeIndex.value = 0
})

watch(open, (isOpen) => {
    if (isOpen) {
        closingForNav.value = false
        ensureIndex()
        nextTick(() => inputRef.value?.focus())
    }
    else {
        query.value = ''
        activeFilter.value = 'all'
        activeIndex.value = 0
    }
})

watch(() => router.url.href, () => {
    if (open.value)
        open.value = false
})

function onGlobalKeydown(event: KeyboardEvent) {
    if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        open.value = !open.value
        return
    }

    if (event.key === '/' && !open.value && !event.metaKey && !event.ctrlKey && !event.altKey) {
        const target = event.target as HTMLElement | null
        const tag = target?.tagName
        if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || target?.isContentEditable)
            return
        event.preventDefault()
        openSearch()
    }
}

onMounted(() => {
    isMac.value = /Mac|iPhone|iPad|iPod/i.test(navigator.platform || navigator.userAgent)
    window.addEventListener('keydown', onGlobalKeydown)
})

onBeforeUnmount(() => {
    window.removeEventListener('keydown', onGlobalKeydown)
})
</script>

<template>
    <DialogRoot v-model:open="open">
        <button
            type="button"
            aria-label="搜索全站内容"
            aria-keyshortcuts="Meta+K Control+K /"
            class="motion-button inline-flex min-h-10 items-center gap-2 rounded-md border border-transparent px-2.5 text-sm text-muted outline-none transition-colors hover:border-accented hover:bg-elevated/70 hover:text-highlighted focus-visible:ring-2 focus-visible:ring-ring sm:border-default sm:bg-card sm:px-3"
            @click="openSearch"
        >
            <IconSearch aria-hidden="true" class="size-4.5 shrink-0" />
            <span class="hidden sm:inline">搜索</span>
            <kbd class="hidden rounded-xs border border-default bg-elevated px-1.5 py-0.5 font-mono text-[11px] text-dimmed sm:inline-block">{{ isMac ? '⌘K' : 'Ctrl K' }}</kbd>
        </button>

        <DialogPortal>
            <DialogOverlay
                data-slot="sheet-overlay"
                class="fixed inset-0 z-50 bg-black/65 backdrop-blur-xs"
            />
            <DialogContent
                aria-label="站内搜索"
                class="fixed top-[10vh] left-1/2 z-50 flex max-h-[80dvh] w-[calc(100vw-2rem)] max-w-2xl -translate-x-1/2 flex-col overflow-hidden rounded-lg border border-accented/70 bg-card shadow-2xl outline-none"
                @open-auto-focus.prevent
                @close-auto-focus="onCloseAutoFocus"
            >
                <DialogTitle class="sr-only">
                    搜索视频、速报与作品
                </DialogTitle>
                <DialogDescription class="sr-only">
                    输入标题、技术标签、期号或关键词，使用上下方向键选择并回车跳转。
                </DialogDescription>

                <div class="flex items-center gap-3 border-b border-default px-4">
                    <IconSearch aria-hidden="true" class="size-5 shrink-0 text-muted" />
                    <input
                        ref="inputRef"
                        v-model="query"
                        type="search"
                        autocomplete="off"
                        spellcheck="false"
                        placeholder="搜索视频、速报、作品、标签或期号（如 Redis / 周报 / EP.22）..."
                        aria-label="搜索关键词"
                        class="h-14 min-w-0 flex-1 bg-transparent text-base text-highlighted placeholder:text-dimmed focus:outline-none [&::-webkit-search-cancel-button]:hidden"
                        @keydown="onInputKeydown"
                    >
                    <button
                        v-if="query"
                        type="button"
                        aria-label="清空搜索词"
                        class="inline-flex size-9 shrink-0 items-center justify-center text-muted outline-none transition-colors hover:bg-elevated hover:text-highlighted focus-visible:ring-2 focus-visible:ring-ring"
                        @click="query = ''; inputRef?.focus()"
                    >
                        <IconX aria-hidden="true" class="size-4" />
                    </button>
                    <DialogClose
                        aria-label="关闭搜索"
                        class="inline-flex h-8 shrink-0 items-center justify-center rounded-sm border border-default bg-elevated/60 px-2 font-mono text-xs text-muted outline-none transition-colors hover:border-accented hover:bg-elevated hover:text-highlighted focus-visible:ring-2 focus-visible:ring-ring"
                    >
                        ESC
                    </DialogClose>
                </div>

                <div class="flex flex-wrap items-center justify-between gap-2 border-b border-default px-4">
                    <div class="flex items-center gap-1" role="tablist" aria-label="按内容类型筛选">
                        <button
                            v-for="tab in searchFilters"
                            :key="tab.value"
                            type="button"
                            role="tab"
                            :aria-selected="activeFilter === tab.value"
                            class="relative -mb-px inline-flex min-h-10 items-center gap-1.5 px-2.5 text-xs outline-none transition-colors first:pl-0 focus-visible:ring-2 focus-visible:ring-ring"
                            :class="activeFilter === tab.value ? 'font-bold text-highlighted' : 'text-muted hover:text-highlighted'"
                            @click="activeFilter = tab.value; inputRef?.focus()"
                        >
                            <span>{{ tab.label }}</span>
                            <span v-if="indexItems.length" class="font-mono text-[11px] tabular-nums" :class="activeFilter === tab.value ? 'text-highlighted/75' : 'text-dimmed'">
                                {{ filterCounts[tab.value] }}
                            </span>
                            <span
                                v-if="activeFilter === tab.value"
                                class="pointer-events-none absolute bottom-0 h-[3px] bg-primary"
                                :class="tab.value === 'all' ? 'right-2.5 left-0' : 'inset-x-2.5'"
                                aria-hidden="true"
                            />
                        </button>
                    </div>
                    <span class="font-mono text-xs text-dimmed tabular-nums">
                        {{ hasQuery ? `${displayedItems.length} 条结果` : activeFilter === 'all' ? '快速直达' : `${displayedItems.length} 条内容` }}
                    </span>
                </div>

                <div ref="listRef" class="min-h-0 flex-1 overflow-y-auto" role="listbox" aria-label="搜索结果">
                    <div v-if="loading" class="divide-y divide-default">
                        <div v-for="n in 4" :key="n" class="flex items-start gap-3.5 px-4 py-3.5">
                            <UiSkeleton class="mt-0.5 size-8 shrink-0 rounded-sm" />
                            <div class="min-w-0 flex-1 space-y-2">
                                <UiSkeleton class="h-3.5 w-28" />
                                <UiSkeleton class="h-4 w-2/3" />
                                <UiSkeleton class="h-3.5 w-4/5" />
                            </div>
                        </div>
                    </div>

                    <div v-else-if="loadError" class="px-5 py-10 text-center">
                        <p class="text-sm font-medium text-highlighted">
                            索引加载失败
                        </p>
                        <p class="mt-1 text-xs text-muted">
                            请检查网络后重试。
                        </p>
                        <UiButton variant="outline" size="sm" class="mt-4" @click="ensureIndex">
                            重新加载
                        </UiButton>
                    </div>

                    <div v-else-if="!displayedItems.length" class="px-5 py-12 text-center">
                        <p class="text-base font-bold text-highlighted">
                            没有找到「{{ query }}」相关内容
                        </p>
                        <p class="mt-2 text-sm text-muted">
                            可以换一个技术关键词（如 NestJS、Vue、npm、周报），或切换上方内容类型。
                        </p>
                    </div>

                    <ul v-else class="divide-y divide-default">
                        <li
                            v-for="(item, index) in displayedItems"
                            :key="item.path"
                            role="option"
                            :aria-selected="index === activeIndex"
                            :data-active="index === activeIndex"
                        >
                            <button
                                type="button"
                                class="group flex w-full items-start gap-3.5 px-4 py-3.5 text-left outline-none transition-colors focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring"
                                :class="index === activeIndex ? 'bg-elevated/70' : 'hover:bg-elevated/45'"
                                @mouseenter="activeIndex = index"
                                @click="selectItem(item)"
                            >
                                <span
                                    class="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-sm border border-default"
                                    :class="item.kind === 'series' ? 'border-transparent bg-primary text-black' : 'bg-elevated/60 text-muted group-hover:text-highlighted'"
                                >
                                    <component :is="kindIcon(item.kind)" aria-hidden="true" class="size-4" />
                                </span>

                                <span class="min-w-0 flex-1">
                                    <span class="flex min-w-0 items-center gap-x-2">
                                        <span
                                            v-if="item.badge"
                                            class="inline-flex shrink-0 items-center rounded-xs px-1.5 py-0.5 font-mono text-[11px] tabular-nums"
                                            :class="item.badge === '周报' || item.kind === 'series' ? 'bg-primary font-bold text-black' : 'border border-default bg-elevated text-toned'"
                                        >
                                            {{ item.badge }}
                                        </span>
                                        <span class="shrink-0 text-xs text-dimmed">{{ searchKindLabel[item.kind] }}</span>
                                        <span v-if="item.meta" aria-hidden="true" class="shrink-0 text-xs text-dimmed">·</span>
                                        <span v-if="item.meta" class="min-w-0 truncate text-xs text-muted">{{ item.meta }}</span>
                                    </span>

                                    <span class="mt-1 block truncate text-sm font-bold text-highlighted transition-colors group-hover:text-primary sm:text-[15px]">
                                        {{ item.title }}
                                    </span>

                                    <span class="mt-0.5 line-clamp-1 block text-xs leading-5 text-muted">
                                        {{ item.description }}
                                    </span>
                                </span>

                                <IconArrowRight
                                    aria-hidden="true"
                                    class="mt-2 size-4 shrink-0 transition-transform"
                                    :class="index === activeIndex ? 'translate-x-0.5 text-primary' : 'text-dimmed opacity-60'"
                                />
                            </button>
                        </li>
                    </ul>
                </div>

                <div class="hidden items-center justify-between border-t border-default bg-elevated/35 px-4 py-2.5 text-xs text-muted sm:flex">
                    <div class="flex items-center gap-4">
                        <span class="inline-flex items-center gap-1">
                            <kbd class="border border-default bg-default px-1.5 py-0.5 font-mono text-[11px]">↑↓</kbd>
                            选择
                        </span>
                        <span class="inline-flex items-center gap-1">
                            <kbd class="border border-default bg-default px-1.5 py-0.5 font-mono text-[11px]">Enter</kbd>
                            打开
                        </span>
                        <span class="inline-flex items-center gap-1">
                            <kbd class="border border-default bg-default px-1.5 py-0.5 font-mono text-[11px]">/</kbd>
                            快速唤起
                        </span>
                    </div>
                    <span class="font-mono tabular-nums text-dimmed">prop.show</span>
                </div>
            </DialogContent>
        </DialogPortal>
    </DialogRoot>
</template>
