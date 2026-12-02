<script setup lang="ts">
import type { Props } from '@/pages/news/[slug].server'
import IconArrowLeft from '~icons/tabler/arrow-left'
import IconArrowRight from '~icons/tabler/arrow-right'
import IconExternalLink from '~icons/tabler/external-link'
import IconSatelliteOff from '~icons/tabler/satellite-off'
import { useArchiveBack } from '@/utils/archive-back'
import { contentDateText } from '@/utils/content-date'

defineProps<Props>()

const backTo = useArchiveBack('/news')
</script>

<template>
    <main class="mx-auto max-w-3xl">
        <ReadingProgress />

        <div class="my-8 md:my-12">
            <SiteLink :to="backTo" class="group -my-2 inline-flex min-h-11 items-center gap-2 text-sm font-medium text-muted outline-none transition-colors hover:text-highlighted focus-visible:ring-2 focus-visible:ring-ring">
                <IconArrowLeft aria-hidden="true" class="size-4 transition-transform group-hover:-translate-x-1" />
                返回速报
            </SiteLink>
        </div>

        <section v-if="pending" aria-label="正在加载速报" class="mb-12">
            <UiSkeleton class="h-9 w-4/5 sm:h-10 lg:h-13" />
            <div class="mt-4 flex flex-wrap gap-3">
                <UiSkeleton class="h-4 w-36" />
                <UiSkeleton class="h-4 w-24" />
            </div>
            <div class="mt-8 space-y-4 border-t border-default pt-8">
                <UiSkeleton class="h-5 w-full" />
                <UiSkeleton class="h-5 w-full" />
                <UiSkeleton class="h-5 w-5/6" />
                <UiSkeleton class="h-5 w-full" />
            </div>
        </section>

        <template v-else-if="letter">
            <header>
                <!-- impeccable-disable-next-line design-system-font-size — 28/32/40 是 DESIGN.md 记录的 Detail Title 响应式三档 -->
                <h1 class="text-[1.75rem] leading-[1.3] font-bold tracking-[-0.02em] sm:text-[2rem] lg:text-[2.5rem]">
                    {{ letter.title }}
                </h1>

                <div class="mt-4 flex flex-wrap items-center justify-between gap-x-4 gap-y-2 text-[13px] text-muted">
                    <div class="flex flex-wrap items-center gap-x-3 gap-y-2">
                        <span
                            v-if="letter.kind"
                            class="inline-flex items-center rounded-xs bg-primary px-2 py-0.5 text-xs font-bold text-primary-foreground"
                        >
                            {{ letter.kind }}
                        </span>
                        <time :datetime="letter.date" class="font-mono tabular-nums">{{ publishedAt.date }} {{ publishedAt.time }}</time>
                        <template v-if="readingMinutes > 0">
                            <span aria-hidden="true">·</span>
                            <span class="tabular-nums">约 {{ readingMinutes }} 分钟阅读</span>
                        </template>
                        <template v-if="letter.source">
                            <span aria-hidden="true">·</span>
                            <SiteLink
                                :to="letter.source"
                                class="inline-flex items-center gap-1 underline decoration-default underline-offset-4 outline-none transition-colors hover:text-highlighted focus-visible:ring-2 focus-visible:ring-ring"
                            >
                                原始来源
                                <IconExternalLink aria-hidden="true" class="size-3.5" />
                            </SiteLink>
                        </template>
                    </div>
                    <CopyLinkButton />
                </div>
            </header>

            <article class="my-8 min-w-0 border-t border-default pt-8">
                <Content :value="letter" />
            </article>

            <nav
                v-if="previousNews || nextNews"
                aria-label="相邻速报"
                class="ch-panel mb-12 grid overflow-hidden"
                :class="previousNews && nextNews ? 'md:grid-cols-2' : ''"
            >
                <SiteLink
                    v-if="previousNews"
                    :to="previousNews.path"
                    class="content-link group flex min-h-32 flex-col justify-between p-5 outline-none transition-colors hover:bg-elevated/55 focus-visible:bg-elevated/55 focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring"
                    :class="nextNews ? 'border-b border-default md:border-r md:border-b-0' : ''"
                >
                    <div class="flex items-center gap-2 text-sm text-muted">
                        <IconArrowLeft aria-hidden="true" class="size-4 transition-transform group-hover:-translate-x-1" />
                        上一条
                    </div>
                    <div class="mt-3">
                        <div class="flex items-center gap-2 font-mono text-xs tabular-nums text-muted">
                            <span v-if="previousNews.kind" class="rounded-xs bg-primary px-1.5 py-0.5 font-sans text-[11px] font-bold text-primary-foreground">
                                {{ previousNews.kind }}
                            </span>
                            <span>{{ contentDateText(previousNews.date) }}</span>
                        </div>
                        <div class="mt-1.5 line-clamp-2 font-bold text-highlighted transition-colors group-hover:text-primary">
                            {{ previousNews.title }}
                        </div>
                    </div>
                </SiteLink>

                <SiteLink
                    v-if="nextNews"
                    :to="nextNews.path"
                    class="content-link group flex min-h-32 flex-col items-end justify-between p-5 text-right outline-none transition-colors hover:bg-elevated/55 focus-visible:bg-elevated/55 focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring"
                    :class="previousNews ? 'md:col-start-2' : ''"
                >
                    <div class="flex items-center gap-2 text-sm text-muted">
                        下一条
                        <IconArrowRight aria-hidden="true" class="size-4 transition-transform group-hover:translate-x-1" />
                    </div>
                    <div class="mt-3">
                        <div class="flex items-center justify-end gap-2 font-mono text-xs tabular-nums text-muted">
                            <span>{{ contentDateText(nextNews.date) }}</span>
                            <span v-if="nextNews.kind" class="rounded-xs bg-primary px-1.5 py-0.5 font-sans text-[11px] font-bold text-primary-foreground">
                                {{ nextNews.kind }}
                            </span>
                        </div>
                        <div class="mt-1.5 line-clamp-2 font-bold text-highlighted transition-colors group-hover:text-primary">
                            {{ nextNews.title }}
                        </div>
                    </div>
                </SiteLink>
            </nav>

            <footer class="mb-12 flex flex-wrap items-center justify-between gap-4 pt-2">
                <SiteLink :to="backTo" class="group inline-flex min-h-11 items-center gap-2 text-sm text-muted outline-none transition-colors hover:text-highlighted focus-visible:ring-2 focus-visible:ring-ring">
                    <IconArrowLeft aria-hidden="true" class="size-4 transition-transform group-hover:-translate-x-1" />
                    返回速报列表
                </SiteLink>
                <UiButton to="/news" variant="outline">
                    全部速报
                    <IconArrowRight aria-hidden="true" />
                </UiButton>
            </footer>
        </template>

        <UiEmpty v-else class="my-20">
            <UiEmptyHeader>
                <UiEmptyMedia variant="icon">
                    <IconSatelliteOff aria-hidden="true" />
                </UiEmptyMedia>
                <UiEmptyTitle>速报不存在</UiEmptyTitle>
                <UiEmptyDescription>这条速报可能已被移动或删除。</UiEmptyDescription>
            </UiEmptyHeader>
            <UiEmptyContent>
                <UiButton to="/news">
                    返回速报
                </UiButton>
            </UiEmptyContent>
        </UiEmpty>
    </main>
</template>
