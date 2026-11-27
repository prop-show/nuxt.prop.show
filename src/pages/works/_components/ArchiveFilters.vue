<script setup lang="ts">
import type { Creator, Work } from '@/content'
import IconX from '~icons/tabler/x'

const props = defineProps<{
    creators: readonly Creator[]
    works: readonly Work[]
    activeAuthor?: string
    resultCount: number
}>()

function creatorKey(creator: Creator) {
    return creator.stem.split('/').at(-1) || creator.stem
}

const authorCounts = computed(() => {
    const counts = new Map<string, number>()
    for (const work of props.works)
        counts.set(work.author, (counts.get(work.author) ?? 0) + 1)
    return counts
})
</script>

<template>
    <section aria-label="按作者筛选">
        <div class="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-b border-default">
            <div class="flex flex-wrap items-center gap-x-2 sm:gap-x-3">
                <SiteLink
                    preserve-scroll
                    to="/works"
                    :aria-current="!activeAuthor ? 'true' : undefined"
                    class="relative -mb-px inline-flex min-h-11 items-center gap-1.5 px-2.5 text-sm outline-none transition-colors first:pl-0 focus-visible:ring-2 focus-visible:ring-ring"
                    :class="!activeAuthor ? 'font-bold text-highlighted' : 'text-muted hover:text-highlighted'"
                >
                    <span>全部成员</span>
                    <span class="font-mono text-xs tabular-nums" :class="!activeAuthor ? 'text-highlighted/70' : 'text-muted/70'">{{ works.length }}</span>
                    <span v-if="!activeAuthor" class="pointer-events-none absolute right-2.5 bottom-0 left-0 h-[3px] bg-primary" aria-hidden="true" />
                </SiteLink>

                <SiteLink
                    v-for="creator in creators"
                    :key="creator.stem"
                    :aria-current="activeAuthor === creatorKey(creator) ? 'true' : undefined"
                    preserve-scroll
                    :to="activeAuthor === creatorKey(creator) ? '/works' : { path: '/works', query: { author: creatorKey(creator) } }"
                    class="relative -mb-px inline-flex min-h-11 items-center gap-2 px-2.5 text-sm outline-none transition-colors focus-visible:ring-2 focus-visible:ring-ring"
                    :class="activeAuthor === creatorKey(creator) ? 'font-bold text-highlighted' : 'text-muted hover:text-highlighted'"
                >
                    <CreatorAvatar
                        :creator="creator"
                        size="xs"
                        class="size-5 shrink-0"
                    />
                    <span>{{ creator.name }}</span>
                    <span class="font-mono text-xs tabular-nums" :class="activeAuthor === creatorKey(creator) ? 'text-highlighted/70' : 'text-muted/70'">{{ authorCounts.get(creatorKey(creator)) ?? 0 }}</span>
                    <span v-if="activeAuthor === creatorKey(creator)" class="pointer-events-none absolute inset-x-2.5 bottom-0 h-[3px] bg-primary" aria-hidden="true" />
                </SiteLink>
            </div>

            <SiteLink
                v-if="activeAuthor && resultCount"
                preserve-scroll
                to="/works"
                class="inline-flex min-h-11 items-center gap-1 text-[13px] text-muted outline-none transition-colors hover:text-highlighted focus-visible:ring-2 focus-visible:ring-ring"
            >
                <IconX aria-hidden="true" class="size-3.5" />
                清除筛选
            </SiteLink>
        </div>
    </section>
</template>
