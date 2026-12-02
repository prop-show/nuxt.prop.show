<script setup lang="ts">
import type { Props } from '@/pages/works/[slug].server'
import IconAlertTriangle from '~icons/tabler/alert-triangle'
import IconArchiveOff from '~icons/tabler/archive-off'
import IconArrowLeft from '~icons/tabler/arrow-left'
import IconArrowRight from '~icons/tabler/arrow-right'
import IconArrowUpRight from '~icons/tabler/arrow-up-right'
import IconBrandGithub from '~icons/tabler/brand-github'
import IconExternalLink from '~icons/tabler/external-link'
import IconUserQuestion from '~icons/tabler/user-question'
import { useArchiveBack } from '@/utils/archive-back'

defineProps<Props>()

const backTo = useArchiveBack('/works')
</script>

<template>
    <main class="mx-auto max-w-3xl">
        <ReadingProgress />

        <div class="my-8 md:my-12">
            <SiteLink :to="backTo" class="group -my-2 inline-flex min-h-11 items-center gap-2 text-sm font-medium text-muted outline-none transition-colors hover:text-highlighted focus-visible:ring-2 focus-visible:ring-ring">
                <IconArrowLeft aria-hidden="true" class="size-4 transition-transform group-hover:-translate-x-1" />
                返回作品
            </SiteLink>
        </div>

        <section v-if="pending" aria-label="正在加载作品" class="mb-12 space-y-5">
            <UiSkeleton class="h-9 w-4/5 sm:h-10 lg:h-13" />
            <UiSkeleton class="h-4 w-24" />
            <UiSkeleton class="h-6 w-full" />
            <UiSkeleton class="h-6 w-2/3" />
            <div class="flex flex-col gap-4 bg-elevated/55 p-6 sm:flex-row sm:items-center sm:justify-between">
                <UiSkeleton class="h-6 w-32" />
                <div class="flex flex-wrap gap-3">
                    <UiSkeleton class="h-11 w-full sm:w-36" />
                    <UiSkeleton class="h-11 w-full sm:w-36" />
                </div>
            </div>
            <div class="flex items-center gap-3">
                <UiSkeleton class="size-12 shrink-0 rounded-sm" />
                <div class="space-y-2">
                    <UiSkeleton class="h-4 w-24" />
                    <UiSkeleton class="h-3.5 w-32" />
                </div>
            </div>
            <UiSkeleton class="h-6 w-40" />
            <div class="space-y-4 border-t border-default pt-8">
                <UiSkeleton class="h-5 w-full" />
                <UiSkeleton class="h-5 w-full" />
                <UiSkeleton class="h-5 w-5/6" />
            </div>
        </section>

        <UiAlert
            v-else-if="error"
            class="my-20"
            variant="destructive"
        >
            <IconAlertTriangle aria-hidden="true" />
            <UiAlertTitle>作品资料加载失败</UiAlertTitle>
            <UiAlertDescription>刷新页面重试。</UiAlertDescription>
        </UiAlert>

        <template v-else-if="work">
            <header>
                <!-- impeccable-disable-next-line design-system-font-size — 28/32/40 是 DESIGN.md 记录的 Detail Title 响应式三档 -->
                <h1 class="text-[1.75rem] leading-[1.3] font-bold tracking-[-0.02em] sm:text-[2rem] lg:text-[2.5rem]">
                    {{ work.title }}
                </h1>
                <div class="mt-4 flex flex-wrap items-center justify-between gap-x-4 gap-y-2 text-[13px] text-muted">
                    <div class="flex flex-wrap items-center gap-x-2.5 gap-y-2">
                        <span class="bg-elevated px-2 py-0.5 font-medium text-highlighted">{{ work.type }}</span>
                        <template v-if="readingMinutes > 0">
                            <span aria-hidden="true">·</span>
                            <span class="tabular-nums">约 {{ readingMinutes }} 分钟阅读</span>
                        </template>
                    </div>
                    <CopyLinkButton />
                </div>
                <p v-if="work.description" class="mt-5 text-base leading-8 text-muted">
                    {{ work.description }}
                </p>

                <div v-if="work.website || work.repository" class="mt-6 flex flex-col gap-4 bg-elevated/55 p-6 sm:flex-row sm:items-center sm:justify-between">
                    <h2 class="text-base font-bold text-highlighted">
                        {{ work.website && work.repository ? '在线体验与源码' : work.website ? '在线体验' : '项目源码' }}
                    </h2>
                    <div class="flex flex-wrap gap-3">
                        <UiButton
                            v-if="work.website"
                            :to="work.website"
                            target="_blank"
                            rel="noopener noreferrer"
                            size="lg"
                            class="min-h-11 w-full sm:w-auto"
                        >
                            <IconExternalLink aria-hidden="true" />
                            打开作品网站
                        </UiButton>
                        <UiButton
                            v-if="work.repository"
                            :to="work.repository"
                            target="_blank"
                            rel="noopener noreferrer"
                            size="lg"
                            class="min-h-11 w-full sm:w-auto"
                            :variant="work.website ? 'outline' : 'default'"
                        >
                            <IconBrandGithub aria-hidden="true" />
                            打开代码仓库
                        </UiButton>
                    </div>
                </div>
                <div class="mt-6 flex flex-wrap items-center justify-between gap-4">
                    <SiteLink
                        v-if="creator"
                        :to="creator.href"
                        target="_blank"
                        rel="noopener noreferrer"
                        class="group inline-flex items-center gap-3 outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    >
                        <CreatorAvatar :creator="creator" size="md" class="shrink-0" />
                        <div class="min-w-0">
                            <span class="flex items-center gap-1 text-sm font-medium group-hover:text-primary">
                                {{ creator.name }}
                                <IconArrowUpRight aria-hidden="true" class="size-4" />
                            </span>
                            <p class="mt-1 text-sm leading-5 text-muted">
                                {{ creator.role }}
                            </p>
                        </div>
                    </SiteLink>
                    <p v-else class="flex items-center gap-2 text-sm text-muted">
                        <IconUserQuestion aria-hidden="true" class="size-5" />
                        未知作者
                    </p>

                    <SiteLink
                        v-if="creator"
                        :to="{ path: '/works', query: { author: creator.slug } }"
                        class="group inline-flex min-h-10 items-center gap-1.5 text-sm text-muted outline-none transition-colors hover:text-highlighted focus-visible:ring-2 focus-visible:ring-ring"
                    >
                        查看 {{ creator.name }} 的全部作品
                        <IconArrowRight aria-hidden="true" class="size-4 transition-transform group-hover:translate-x-1" />
                    </SiteLink>
                </div>

                <TagList v-if="work.tags?.length" :tags="work.tags" size="md" class="mt-6" />
            </header>

            <article class="my-10 min-w-0 border-t border-default pt-8 wrap-anywhere [&_pre]:max-w-full [&_pre]:overflow-x-auto">
                <Content :value="work" />
            </article>

            <section v-if="relatedWorks.length" aria-labelledby="related-works-heading" class="mb-10 border-t border-default pt-8">
                <div class="mb-5 flex items-baseline justify-between gap-4">
                    <h2 id="related-works-heading" class="text-lg font-bold text-highlighted">
                        更多工作室作品
                    </h2>
                    <SiteLink to="/works" class="group inline-flex min-h-10 items-center gap-1.5 text-sm text-muted outline-none transition-colors hover:text-highlighted focus-visible:ring-2 focus-visible:ring-ring">
                        全部作品
                        <IconArrowRight aria-hidden="true" class="size-4 transition-transform group-hover:translate-x-1" />
                    </SiteLink>
                </div>

                <div class="grid gap-4 sm:grid-cols-2">
                    <SiteLink
                        v-for="item in relatedWorks"
                        :key="item.stem"
                        :to="item.path"
                        class="studio-card group flex min-w-0 flex-col justify-between bg-elevated/55 p-5 outline-none hover:bg-elevated focus-visible:ring-2 focus-visible:ring-ring"
                    >
                        <div class="min-w-0">
                            <p class="text-xs text-muted">
                                {{ item.type }}
                            </p>
                            <h3 class="mt-1.5 text-base font-bold text-highlighted transition-colors group-hover:text-primary">
                                {{ item.title }}
                            </h3>
                            <p class="mt-2 line-clamp-2 text-sm leading-6 text-muted">
                                {{ item.description }}
                            </p>
                        </div>
                        <span class="mt-4 inline-flex items-center gap-1.5 text-xs font-medium text-muted transition-colors group-hover:text-primary">
                            查看详情
                            <IconArrowRight aria-hidden="true" class="size-3.5 transition-transform group-hover:translate-x-1" />
                        </span>
                    </SiteLink>
                </div>
            </section>

            <footer class="mb-12 flex flex-wrap items-center justify-between gap-4 border-t border-default pt-6">
                <SiteLink :to="backTo" class="group inline-flex min-h-11 items-center gap-2 text-sm text-muted outline-none transition-colors hover:text-highlighted focus-visible:ring-2 focus-visible:ring-ring">
                    <IconArrowLeft aria-hidden="true" class="size-4 transition-transform group-hover:-translate-x-1" />
                    返回作品列表
                </SiteLink>
                <UiButton to="/works" variant="outline">
                    全部作品
                    <IconArrowRight aria-hidden="true" />
                </UiButton>
            </footer>
        </template>

        <UiEmpty v-else class="my-20">
            <UiEmptyHeader>
                <UiEmptyMedia variant="icon">
                    <IconArchiveOff aria-hidden="true" />
                </UiEmptyMedia>
                <UiEmptyTitle>作品不存在</UiEmptyTitle>
                <UiEmptyDescription>这份作品资料可能已被移动或删除。</UiEmptyDescription>
            </UiEmptyHeader>
            <UiEmptyContent>
                <UiButton to="/works">
                    返回作品
                </UiButton>
            </UiEmptyContent>
        </UiEmpty>
    </main>
</template>
