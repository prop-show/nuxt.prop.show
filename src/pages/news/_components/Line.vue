<script lang="ts" setup>
import type { News } from '@/content'
import IconArrowRight from '~icons/tabler/arrow-right'
import { contentDate, contentDateText } from '@/utils/content-date'

defineProps<{
    news: News[]
    total: number
}>()
</script>

<template>
    <section class="mt-8 mb-8 md:mt-10 md:mb-10" aria-label="速报列表">
        <h2 class="sr-only">
            速报列表
        </h2>
        <SectionHeading>
            <span class="font-mono text-sm text-muted tabular-nums">
                共 {{ total }} 条
            </span>
        </SectionHeading>

        <div class="ch-panel overflow-hidden divide-y divide-default">
            <SiteLink
                v-for="item in news"
                :key="item.stem"
                :to="item.path"
                class="content-link group grid gap-y-2 px-5 py-6 outline-none transition-colors hover:bg-elevated/60 focus-visible:bg-elevated/60 focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring sm:grid-cols-[7.5rem_minmax(0,1fr)_1.25rem] sm:items-baseline sm:gap-x-6 sm:px-6 sm:py-7"
            >
                <time :datetime="contentDate(item.date)?.toISOString()" class="font-mono text-[13px] leading-6 text-muted tabular-nums">
                    {{ contentDateText(item.date) }}
                </time>

                <div class="min-w-0">
                    <div class="flex flex-wrap items-center gap-x-2.5 gap-y-1">
                        <span
                            v-if="item.kind"
                            class="inline-flex shrink-0 items-center rounded-xs bg-primary px-2 py-0.5 text-xs font-bold text-primary-foreground"
                        >
                            {{ item.kind }}
                        </span>
                        <h3 class="min-w-0 text-xl leading-[1.4] font-bold text-highlighted transition-colors group-hover:text-primary sm:text-[22px]">
                            {{ item.title }}
                        </h3>
                    </div>
                    <p v-if="item.description" class="mt-2 line-clamp-2 text-base leading-7 text-muted">
                        {{ item.description }}
                    </p>
                </div>

                <IconArrowRight aria-hidden="true" class="hidden size-4 shrink-0 text-muted transition-transform group-hover:translate-x-1 group-hover:text-primary sm:block" />
            </SiteLink>
        </div>
    </section>
</template>
