<script setup lang="ts">
import type { News, Video } from '@/content'
import IconArrowRight from '~icons/tabler/arrow-right'
import { siteConfig } from '@/site-config'
import { contentDate, contentDateText } from '@/utils/content-date'

defineProps<{ videos: Video[], news: News[], videoTotal: number, newsTotal: number }>()

function availablePlatforms(video: Video) {
    return siteConfig.platforms.filter(platform =>
        video.platforms?.[platform.key as keyof NonNullable<Video['platforms']>],
    )
}
</script>

<template>
    <div class="space-y-16 lg:space-y-24">
        <section aria-labelledby="home-videos-heading">
            <SectionHeading title="最近节目" title-id="home-videos-heading">
                <SiteLink to="/videos" class="group inline-flex min-h-11 items-center gap-2 text-sm text-muted outline-none transition-colors hover:text-highlighted focus-visible:ring-2 focus-visible:ring-ring">
                    全部 {{ videoTotal }} 期 <IconArrowRight aria-hidden="true" class="size-4 transition-transform group-hover:translate-x-1" />
                </SiteLink>
            </SectionHeading>

            <div v-if="videos.length" class="grid divide-y divide-default border-y border-default md:grid-cols-3 md:divide-x md:divide-y-0">
                <SiteLink
                    v-for="video in videos"
                    :key="video.stem"
                    :to="video.path"
                    class="content-link group flex min-w-0 flex-col justify-between py-6 outline-none transition-colors hover:bg-elevated/45 focus-visible:bg-elevated/45 focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring md:px-6 md:py-7 md:first:pl-0 md:last:pr-0"
                >
                    <div>
                        <div class="flex items-baseline justify-between gap-3">
                            <span class="font-mono text-3xl leading-none font-light tracking-tight text-muted tabular-nums transition-colors group-hover:text-primary">
                                {{ String(video.order).padStart(2, '0') }}
                            </span>
                            <span class="truncate text-[13px] text-muted">
                                {{ video.category }}
                            </span>
                        </div>

                        <h3 :title="video.title" class="mt-4 line-clamp-2 text-lg leading-[1.45] font-bold text-highlighted transition-colors group-hover:text-primary">
                            {{ video.title }}
                        </h3>

                        <p class="mt-2.5 line-clamp-2 text-sm leading-6 text-muted">
                            {{ video.description }}
                        </p>
                    </div>

                    <div class="mt-6 flex items-center justify-between gap-3 text-[13px] text-muted">
                        <div v-if="availablePlatforms(video).length" class="flex flex-wrap items-center gap-x-3 gap-y-1">
                            <span
                                v-for="platform in availablePlatforms(video)"
                                :key="platform.key"
                                class="inline-flex items-center gap-1"
                            >
                                <component :is="platform.icon" aria-hidden="true" class="size-4" />
                                {{ platform.name }}
                            </span>
                        </div>
                        <span v-else class="font-mono text-[13px] text-muted">
                            {{ video.series ? `${video.series}系列` : '节目说明' }}
                        </span>
                        <IconArrowRight aria-hidden="true" class="size-4 shrink-0 transition-transform group-hover:translate-x-1 group-hover:text-primary" />
                    </div>
                </SiteLink>
            </div>
            <p v-else class="py-6 text-muted">
                暂无视频内容。
            </p>
        </section>

        <section class="grid gap-8 lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-14" aria-labelledby="home-news-heading">
            <div class="flex flex-col justify-between gap-4">
                <div>
                    <h2 id="home-news-heading" class="text-2xl leading-[1.3] font-bold tracking-tight lg:text-3xl">
                        前端速报
                    </h2>
                    <p class="mt-3 text-sm leading-7 text-muted">
                        挑出真正影响写代码的框架更新、工具发布与安全动态。
                    </p>
                </div>

                <SiteLink to="/news" class="group inline-flex min-h-11 items-center gap-2 self-start text-sm text-muted outline-none transition-colors hover:text-highlighted focus-visible:ring-2 focus-visible:ring-ring">
                    全部 {{ newsTotal }} 条 <IconArrowRight aria-hidden="true" class="size-4 transition-transform group-hover:translate-x-1" />
                </SiteLink>
            </div>

            <div v-if="news.length" class="border-y border-default">
                <SiteLink
                    v-for="item in news"
                    :key="item.stem"
                    :to="item.path"
                    class="content-link group grid gap-y-1.5 border-b border-default py-5 outline-none transition-colors last:border-b-0 hover:bg-elevated/45 focus-visible:bg-elevated/45 focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring sm:grid-cols-[6.75rem_minmax(0,1fr)_1.25rem] sm:items-baseline sm:gap-x-5"
                >
                    <time :datetime="contentDate(item.date)?.toISOString()" class="font-mono text-[13px] leading-6 text-muted tabular-nums">
                        {{ contentDateText(item.date) }}
                    </time>
                    <div class="min-w-0">
                        <div class="flex flex-wrap items-center gap-x-2.5 gap-y-1">
                            <span
                                v-if="item.kind"
                                class="inline-flex shrink-0 items-center bg-primary px-2 py-0.5 text-xs font-bold text-black"
                            >
                                {{ item.kind }}
                            </span>
                            <h3 :title="item.title" class="line-clamp-2 min-w-0 text-lg leading-[1.45] font-bold text-highlighted transition-colors group-hover:text-primary">
                                {{ item.title }}
                            </h3>
                        </div>
                        <p v-if="item.description" class="mt-1.5 line-clamp-1 text-sm leading-6 text-muted">
                            {{ item.description }}
                        </p>
                    </div>
                    <IconArrowRight aria-hidden="true" class="hidden size-4 shrink-0 text-muted transition-transform group-hover:translate-x-1 group-hover:text-primary sm:block" />
                </SiteLink>
            </div>
            <p v-else class="py-6 text-muted">
                暂无速报内容。
            </p>
        </section>
    </div>
</template>
