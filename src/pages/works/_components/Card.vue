<script setup lang="ts">
import type { Creator, Work } from '@/content'
import IconArrowRight from '~icons/tabler/arrow-right'
import IconUserQuestion from '~icons/tabler/user-question'

defineProps<{
    work: Work
    creator?: Creator
}>()
</script>

<template>
    <SiteLink
        :to="work.path"
        class="studio-card group flex min-w-0 flex-col justify-between bg-elevated/55 p-6 outline-none hover:bg-elevated focus-visible:ring-2 focus-visible:ring-ring sm:p-7"
    >
        <div class="min-w-0">
            <p class="text-[13px] leading-6 text-muted">
                {{ work.type }}
            </p>
            <h3 class="mt-1.5 text-xl leading-[1.4] font-bold text-highlighted transition-colors group-hover:text-primary sm:text-[22px]">
                {{ work.title }}
            </h3>
            <p class="mt-2.5 line-clamp-2 text-base leading-7 text-muted">
                {{ work.description }}
            </p>

            <TagList v-if="work.tags?.length" :tags="work.tags.filter(tag => tag !== work.type)" :limit="4" class="mt-4" />
        </div>

        <div class="mt-6 flex items-center justify-between gap-4 border-t border-default pt-4">
            <div v-if="creator" class="flex min-w-0 items-center gap-3">
                <CreatorAvatar :creator="creator" size="sm" class="shrink-0" />
                <div class="min-w-0">
                    <div class="truncate text-sm font-medium text-highlighted">
                        {{ creator.name }}
                    </div>
                    <div class="truncate text-[13px] text-muted">
                        {{ creator.role }}
                    </div>
                </div>
            </div>
            <div v-else class="flex items-center gap-2 text-sm text-muted">
                <IconUserQuestion aria-hidden="true" class="size-5" />
                未知作者
            </div>

            <IconArrowRight aria-hidden="true" class="size-5 shrink-0 text-muted transition-transform group-hover:translate-x-1 group-hover:text-primary" />
        </div>
    </SiteLink>
</template>
