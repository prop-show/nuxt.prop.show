<script setup lang="ts">
import type { Props } from '@/pages/videos/[slug].server'
import IconArrowLeft from '~icons/tabler/arrow-left'
import IconArrowRight from '~icons/tabler/arrow-right'
import IconBrandGithub from '~icons/tabler/brand-github'
import IconRoute from '~icons/tabler/route'
import IconVideoOff from '~icons/tabler/video-off'
import VideoPlatformButtons from '@/pages/videos/_components/PlatformButtons.vue'

import { useArchiveBack } from '@/utils/archive-back'
import { contentDate, contentDateText } from '@/utils/content-date'
import { videoNumberLabel } from '@/utils/video'

const props = defineProps<Props>()

const backTo = useArchiveBack('/videos')
const hasBody = computed(() => Boolean(props.video?.html?.trim()))
</script>

<template>
    <main class="mx-auto max-w-3xl">
        <div class="my-8 md:my-12">
            <SiteLink :to="backTo" class="group -my-2 inline-flex min-h-11 items-center gap-2 text-sm font-medium text-muted outline-none transition-colors hover:text-highlighted focus-visible:ring-2 focus-visible:ring-ring">
                <IconArrowLeft aria-hidden="true" class="size-4 transition-transform group-hover:-translate-x-1" />
                返回视频
            </SiteLink>
        </div>

        <section v-if="pending" aria-label="正在加载视频" class="mb-12">
            <UiSkeleton class="h-9 w-4/5 sm:h-10 lg:h-13" />
            <div class="mt-4 flex flex-wrap gap-3">
                <UiSkeleton class="h-4 w-16" />
                <UiSkeleton class="h-4 w-24" />
                <UiSkeleton class="h-4 w-20" />
            </div>
            <div class="mt-5 space-y-2">
                <UiSkeleton class="h-6 w-full" />
                <UiSkeleton class="h-6 w-3/4" />
            </div>
            <div class="mt-6 space-y-4 bg-elevated/55 p-6 sm:p-7">
                <UiSkeleton class="h-7 w-24" />
                <div class="flex flex-wrap gap-3">
                    <UiSkeleton class="h-12 w-full sm:w-44" />
                    <UiSkeleton class="h-12 w-full sm:w-44" />
                </div>
                <UiSkeleton class="h-12 w-full sm:w-40" />
            </div>
            <div class="mt-6 flex gap-2">
                <UiSkeleton class="h-6 w-16" />
                <UiSkeleton class="h-6 w-20" />
            </div>
            <div class="mt-10 space-y-4 border-t border-default pt-7">
                <UiSkeleton class="h-7 w-24" />
                <UiSkeleton class="h-5 w-full" />
                <UiSkeleton class="h-5 w-5/6" />
            </div>
        </section>

        <template v-else-if="video">
            <header>
                <!-- impeccable-disable-next-line design-system-font-size — 28/32/40 是 DESIGN.md 记录的 Detail Title 响应式三档 -->
                <h1 class="text-[1.75rem] leading-[1.3] font-bold tracking-[-0.02em] sm:text-[2rem] lg:text-[2.5rem]">
                    {{ video.title }}
                </h1>

                <div class="mt-4 flex flex-wrap items-center gap-x-2.5 gap-y-2 text-[13px] text-muted">
                    <span class="bg-elevated px-2 py-0.5 font-mono font-semibold text-highlighted tabular-nums">{{ videoNumberLabel(video) }}</span>
                    <template v-if="video.date">
                        <span aria-hidden="true">·</span>
                        <time :datetime="contentDate(video.date)?.toISOString()" class="font-mono tabular-nums">{{ contentDateText(video.date) }}</time>
                    </template>
                    <span aria-hidden="true">·</span>
                    <span>{{ video.category }}</span>
                    <template v-if="video.series">
                        <span aria-hidden="true">·</span>
                        <span>{{ video.series }}</span>
                    </template>
                </div>

                <p v-if="video.description" class="mt-5 text-base leading-8 text-muted">
                    {{ video.description }}
                </p>

                <section v-if="Object.values(video.platforms || {}).some(Boolean) || video.repository" class="mt-6 space-y-4 bg-elevated/55 p-6 sm:p-7">
                    <template v-if="Object.values(video.platforms || {}).some(Boolean)">
                        <h2 class="text-lg leading-[1.4] font-bold lg:text-xl">
                            观看完整视频
                        </h2>
                        <VideoPlatformButtons :platforms="video.platforms" :show-title="false" />
                    </template>
                    <UiButton
                        v-if="video.repository"
                        :to="video.repository"
                        target="_blank"
                        rel="noopener noreferrer"
                        :variant="Object.values(video.platforms || {}).some(Boolean) ? 'outline' : 'default'"
                        size="lg"
                        class="min-h-12 w-full sm:w-auto"
                    >
                        <IconBrandGithub aria-hidden="true" />
                        打开本期代码仓库
                    </UiButton>
                </section>

                <TagList :tags="video.tags" size="md" class="mt-6 items-center" />
            </header>

            <section v-if="isYisiSeries || hasBody" class="my-10 space-y-8">
                <SiteLink
                    v-if="isYisiSeries"
                    to="/series/yisi"
                    class="studio-card group flex items-center justify-between bg-elevated/55 p-5 font-bold outline-none hover:bg-elevated focus-visible:ring-2 focus-visible:ring-ring sm:p-6"
                >
                    <span>
                        <span class="flex items-center gap-2 text-[13px] font-medium text-muted">
                            <span class="inline-block size-2 bg-primary ring-1 ring-black/15 dark:ring-0" aria-hidden="true" />
                            专题实战系列
                        </span>
                        <span class="mt-1.5 block text-highlighted transition-colors group-hover:text-primary">查看「{{ video.series }}」完整课程目录</span>
                    </span>
                    <IconRoute aria-hidden="true" class="size-5 shrink-0 text-muted transition-transform group-hover:translate-x-1 group-hover:text-primary" />
                </SiteLink>

                <article v-if="hasBody" class="min-w-0 border-t border-default pt-7">
                    <h2 class="mb-6 text-lg leading-[1.4] font-bold lg:text-xl">
                        节目说明
                    </h2>
                    <Content :value="video" />
                </article>
            </section>

            <nav aria-label="相邻节目" class="mb-20 grid border-y border-default" :class="[previousVideo && nextVideo ? 'md:grid-cols-2' : '', !(isYisiSeries || hasBody) && 'mt-10']">
                <SiteLink
                    v-if="previousVideo"
                    :to="previousVideo.path"
                    class="content-link group flex min-h-32 flex-col justify-between p-5 outline-none transition-colors hover:bg-elevated/55 focus-visible:bg-elevated/55 focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring"
                    :class="nextVideo ? 'border-b border-default md:border-r md:border-b-0' : ''"
                >
                    <div class="flex items-center gap-2 text-sm text-muted">
                        <IconArrowLeft aria-hidden="true" class="size-4 transition-transform group-hover:-translate-x-1" />
                        上一期
                    </div>
                    <div>
                        <div class="font-mono text-sm font-medium tabular-nums text-primary">
                            {{ videoNumberLabel(previousVideo) }}
                        </div>
                        <div class="mt-1 line-clamp-2 font-bold text-highlighted">
                            {{ previousVideo.title }}
                        </div>
                    </div>
                </SiteLink>

                <SiteLink
                    v-if="nextVideo"
                    :to="nextVideo.path"
                    class="content-link group flex min-h-32 flex-col items-end justify-between p-5 text-right outline-none transition-colors hover:bg-elevated/55 focus-visible:bg-elevated/55 focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring"
                    :class="previousVideo ? 'md:col-start-2' : ''"
                >
                    <div class="flex items-center gap-2 text-sm text-muted">
                        下一期
                        <IconArrowRight aria-hidden="true" class="size-4 transition-transform group-hover:translate-x-1" />
                    </div>
                    <div>
                        <div class="font-mono text-sm font-medium tabular-nums text-primary">
                            {{ videoNumberLabel(nextVideo) }}
                        </div>
                        <div class="mt-1 line-clamp-2 font-bold text-highlighted">
                            {{ nextVideo.title }}
                        </div>
                    </div>
                </SiteLink>
            </nav>
        </template>

        <UiEmpty v-else class="my-20">
            <UiEmptyHeader>
                <UiEmptyMedia variant="icon">
                    <IconVideoOff aria-hidden="true" />
                </UiEmptyMedia>
                <UiEmptyTitle>视频不存在</UiEmptyTitle>
                <UiEmptyDescription>该视频可能已移动或删除。</UiEmptyDescription>
            </UiEmptyHeader>
            <UiEmptyContent>
                <UiButton to="/videos">
                    返回视频
                </UiButton>
            </UiEmptyContent>
        </UiEmpty>
    </main>
</template>
