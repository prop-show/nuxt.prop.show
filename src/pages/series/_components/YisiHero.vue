<script setup lang="ts">
import type { SeriesProgress } from '@/utils/series-progress'
import IconArrowRight from '~icons/tabler/arrow-right'
import IconPlayerPlayFilled from '~icons/tabler/player-play-filled'
import { seriesConfig } from '@/series-config'

const props = defineProps<{
    count: number
    progress?: SeriesProgress
}>()

const phases = seriesConfig.yisi.phases

const visitedCount = computed(() => props.progress?.visited.length ?? 0)
const hasResume = computed(() => Boolean(props.progress?.lastPath && props.progress.lastEpisode !== undefined))

function phaseRange(from: number, to: number) {
    const start = String(from).padStart(2, '0')
    const end = String(to).padStart(2, '0')
    return start === end ? `EP.${start}` : `EP.${start}–${end}`
}
</script>

<template>
    <header class="grid gap-10 border-b border-default pt-8 pb-10 md:pt-12 md:pb-12 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] lg:items-stretch lg:gap-0">
        <div class="flex min-w-0 flex-col justify-between lg:border-r lg:border-default lg:pr-12">
            <div>
                <div class="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-[13px] text-muted">
                    <span class="inline-flex items-center gap-2 bg-elevated px-2 py-0.5 font-medium text-highlighted">
                        <span class="inline-block size-2 bg-primary ring-1 ring-black/15 dark:ring-0" aria-hidden="true" />
                        专题实战系列
                    </span>
                    <span class="font-mono tabular-nums">共 {{ count }} 集 · 按顺序学习</span>
                </div>

                <h1 class="mt-5 max-w-2xl text-3xl leading-[1.2] font-bold tracking-tight sm:text-4xl lg:text-5xl">
                    乙巳：从零构建完整产品
                </h1>

                <p class="mt-5 max-w-xl text-base leading-8 text-muted">
                    通过一个完整项目，按顺序走通工程配置、NestJS API、数据库、Vue 前端、JWT 登录与 Redis 缓存。
                </p>
            </div>

            <div class="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3">
                <SiteLink
                    v-if="count && hasResume && progress?.lastPath"
                    :to="progress.lastPath"
                    class="motion-button group inline-flex min-h-12 items-center gap-2.5 bg-primary px-5 text-sm font-bold text-black outline-none transition-colors hover:bg-primary/90 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                >
                    <IconPlayerPlayFilled aria-hidden="true" class="size-4" />
                    继续学习 EP.{{ String(progress.lastEpisode).padStart(2, '0') }}
                    <IconArrowRight aria-hidden="true" class="size-4 transition-transform group-hover:translate-x-1" />
                </SiteLink>
                <SiteLink
                    v-else-if="count"
                    to="/videos/ys-00-starter"
                    class="motion-button group inline-flex min-h-12 items-center gap-2.5 bg-primary px-5 text-sm font-bold text-black outline-none transition-colors hover:bg-primary/90 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                >
                    <IconPlayerPlayFilled aria-hidden="true" class="size-4" />
                    从前言开始学习
                    <IconArrowRight aria-hidden="true" class="size-4 transition-transform group-hover:translate-x-1" />
                </SiteLink>
                <SiteLink
                    v-if="count && hasResume"
                    to="/videos/ys-00-starter"
                    class="inline-flex min-h-11 items-center text-sm text-muted outline-none transition-colors hover:text-highlighted focus-visible:ring-2 focus-visible:ring-ring"
                >
                    从前言开始
                </SiteLink>
                <a href="#curriculum" class="inline-flex min-h-11 items-center text-sm text-muted outline-none transition-colors hover:text-highlighted focus-visible:ring-2 focus-visible:ring-ring">
                    浏览完整目录 ↓
                </a>
            </div>
        </div>

        <nav aria-label="课程阶段路线图" class="flex flex-col justify-between bg-elevated/55 p-6 sm:p-7 lg:ml-12">
            <div class="flex items-center justify-between gap-3 border-b border-default pb-3 text-[13px] text-muted">
                <span class="font-medium text-highlighted">课程路线图</span>
                <span class="font-mono tabular-nums">
                    {{ visitedCount > 0 ? `已看 ${visitedCount} / ${count} 集` : `${phases.length} 个阶段` }}
                </span>
            </div>

            <ol class="mt-2 divide-y divide-default">
                <li v-for="(phase, index) in phases" :key="phase.title">
                    <a
                        :href="`#phase-${index}`"
                        class="group flex min-h-11 items-center justify-between gap-4 py-2 text-sm outline-none transition-colors hover:text-primary focus-visible:ring-2 focus-visible:ring-ring"
                    >
                        <span class="flex items-center gap-3">
                            <span class="font-mono text-xs text-muted tabular-nums">0{{ index + 1 }}</span>
                            <span class="font-medium text-highlighted transition-colors group-hover:text-primary">{{ phase.title }}</span>
                        </span>
                        <span class="font-mono text-xs text-muted tabular-nums">{{ phaseRange(phase.from, phase.to) }}</span>
                    </a>
                </li>
            </ol>
        </nav>
    </header>
</template>
