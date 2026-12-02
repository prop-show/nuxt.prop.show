<script setup lang="ts">
import type { Video } from '@/content'
import IconArrowRight from '~icons/tabler/arrow-right'
import IconArrowUpRight from '~icons/tabler/arrow-up-right'
import IconPlayerPlayFilled from '~icons/tabler/player-play-filled'
import { seriesConfig } from '@/series-config'
import { siteConfig } from '@/site-config'

const props = defineProps<{
    video?: Video
    videoTotal: number
    newsTotal: number
    workTotal: number
    seriesTotal: number
}>()

const series = seriesConfig.yisi

const quickPlatforms = computed(() => {
    if (!props.video?.platforms)
        return []
    return siteConfig.platforms.flatMap((platform) => {
        const href = props.video?.platforms?.[platform.key as keyof NonNullable<Video['platforms']>]
        return href ? [{ ...platform, href }] : []
    })
})

const episodeNumber = computed(() => props.video ? String(props.video.order).padStart(2, '0') : '--')
</script>

<template>
    <header class="pt-6 pb-14 sm:pt-8 sm:pb-20">
        <div class="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-b border-default pb-4 text-[13px] text-muted">
            <h1 class="flex items-center gap-2.5 font-medium text-highlighted">
                <span class="inline-block size-2 shrink-0 rounded-xs bg-primary ring-1 ring-black/15 dark:ring-0" aria-hidden="true" />
                前端独立频道 · 视频、速报与开源工具
            </h1>
            <p class="font-mono tabular-nums">
                {{ videoTotal }} 期视频 · {{ newsTotal }} 条速报 · {{ workTotal }} 件作品
            </p>
        </div>

        <article
            v-if="video"
            class="grid gap-10 border-b border-default py-10 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] lg:items-stretch lg:gap-0 lg:py-12"
        >
            <div class="flex min-w-0 flex-col justify-between lg:border-r lg:border-default lg:pr-12">
                <div>
                    <div class="flex flex-wrap items-center gap-x-2.5 gap-y-1.5 text-[13px] text-muted">
                        <span class="ch-badge font-semibold text-highlighted">
                            第{{ episodeNumber }}期
                        </span>
                        <span>最新节目</span>
                        <span aria-hidden="true">·</span>
                        <span>{{ video.category }}</span>
                    </div>

                    <h2 class="mt-5 max-w-2xl text-3xl leading-[1.16] font-extrabold tracking-tight text-highlighted sm:text-4xl lg:text-[2.85rem]">
                        <SiteLink
                            :to="video.path"
                            class="outline-none transition-colors hover:text-primary focus-visible:ring-2 focus-visible:ring-ring"
                        >
                            {{ video.title }}
                        </SiteLink>
                    </h2>

                    <p class="mt-5 max-w-xl text-base leading-8 text-muted sm:text-[17px]">
                        {{ video.description }}
                    </p>
                </div>

                <div class="mt-8 flex flex-wrap items-center gap-x-3 gap-y-3 pt-2">
                    <SiteLink
                        :to="video.path"
                        class="ch-cta-primary motion-button group inline-flex min-h-12 items-center gap-2.5 px-5 text-sm font-bold outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                    >
                        <IconPlayerPlayFilled aria-hidden="true" class="size-4" />
                        观看本期节目
                        <IconArrowRight aria-hidden="true" class="size-4 transition-transform group-hover:translate-x-1" />
                    </SiteLink>

                    <div v-if="quickPlatforms.length" class="flex flex-wrap items-center gap-1.5">
                        <SiteLink
                            v-for="platform in quickPlatforms"
                            :key="platform.key"
                            :to="platform.href"
                            target="_blank"
                            rel="noopener noreferrer"
                            :aria-label="`在 ${platform.name} 观看第${episodeNumber}期（新窗口打开）`"
                            class="inline-flex min-h-11 items-center gap-1.5 rounded-md border border-transparent px-3 text-sm text-muted outline-none transition-colors hover:border-default hover:bg-card hover:text-highlighted focus-visible:ring-2 focus-visible:ring-ring"
                        >
                            <component :is="platform.icon" aria-hidden="true" class="size-4" />
                            {{ platform.name }}
                            <IconArrowUpRight aria-hidden="true" class="size-3.5 opacity-60" />
                        </SiteLink>
                    </div>
                </div>
            </div>

            <aside class="ch-series-card flex flex-col justify-between gap-6 p-6 sm:p-8 lg:ml-12">
                <div>
                    <div class="flex items-center justify-between gap-3 text-[13px] font-medium text-toned">
                        <span class="inline-flex items-center gap-2">
                            <span class="inline-block size-2 rounded-xs bg-primary ring-1 ring-black/15 dark:ring-0" aria-hidden="true" />
                            专题实战系列
                        </span>
                        <span class="font-mono font-semibold text-primary tabular-nums">{{ seriesTotal }} 集完结</span>
                    </div>

                    <h3 class="mt-3 text-xl leading-7 font-bold tracking-tight text-highlighted sm:text-2xl">
                        {{ series.title }}
                    </h3>

                    <p class="mt-3 text-sm leading-7 text-toned">
                        {{ series.description }}
                    </p>

                    <ol class="mt-5 flex flex-wrap gap-1.5" aria-label="课程阶段">
                        <li
                            v-for="(phase, index) in series.phases"
                            :key="phase.title"
                            class="inline-flex items-center gap-1 rounded-sm border border-[#E7DA89] bg-[#FDF7D5] px-2 py-1 text-xs font-medium text-highlighted dark:border-primary/25 dark:bg-primary/12"
                        >
                            <span class="font-mono text-[11px] font-semibold text-primary tabular-nums">0{{ index + 1 }}</span>
                            {{ phase.title }}
                        </li>
                    </ol>
                </div>

                <SiteLink
                    :to="series.path"
                    class="group inline-flex min-h-11 items-center justify-between gap-3 border-t border-[#EAE1A8] pt-4 text-sm font-bold text-highlighted outline-none transition-colors hover:text-primary focus-visible:ring-2 focus-visible:ring-ring dark:border-white/15 dark:text-primary dark:hover:text-white"
                >
                    <span>按目录从前言开始学</span>
                    <IconArrowRight aria-hidden="true" class="size-4 transition-transform group-hover:translate-x-1" />
                </SiteLink>
            </aside>
        </article>

        <p v-else class="py-10 text-base text-muted">
            节目正在整理中，先看看<SiteLink to="/news" class="underline underline-offset-4">
                技术速报
            </SiteLink>。
        </p>
    </header>
</template>
