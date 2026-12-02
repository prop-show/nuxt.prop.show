<script setup lang="ts">
import type { Creator, Work } from '@/content'
import { useShared } from '@void/vue'
import IconArrowRight from '~icons/tabler/arrow-right'
import IconArrowUpRight from '~icons/tabler/arrow-up-right'

defineProps<{
    works: Work[]
    workTotal: number
}>()

const { creators } = useShared<{ creators: Creator[] }>()

const creatorsByKey = computed(() => new Map(
    creators.map(creator => [creator.stem.split('/').at(-1) || creator.stem, creator]),
))

function profileLabel(href: string) {
    const hostname = new URL(href).hostname
    return hostname === 'github.com' ? 'GitHub' : hostname
}
</script>

<template>
    <section class="mt-16 lg:mt-24" aria-labelledby="home-works-heading">
        <SectionHeading title="工作室作品" title-id="home-works-heading">
            <div class="flex flex-wrap items-center gap-x-5 gap-y-2">
                <SiteLink to="/about" class="group inline-flex min-h-11 items-center gap-2 text-sm text-muted outline-none transition-colors hover:text-highlighted focus-visible:ring-2 focus-visible:ring-ring">
                    认识团队
                    <IconArrowRight aria-hidden="true" class="size-4 transition-transform group-hover:translate-x-1" />
                </SiteLink>
                <SiteLink to="/works" class="group inline-flex min-h-11 items-center gap-2 text-sm text-muted outline-none transition-colors hover:text-highlighted focus-visible:ring-2 focus-visible:ring-ring">
                    全部 {{ workTotal }} 件作品
                    <IconArrowRight aria-hidden="true" class="size-4 transition-transform group-hover:translate-x-1" />
                </SiteLink>
            </div>
        </SectionHeading>

        <div v-if="works.length" class="grid gap-4 md:grid-cols-3">
            <SiteLink
                v-for="work in works"
                :key="work.stem"
                :to="work.path"
                class="studio-card group flex min-w-0 flex-col justify-between p-5 outline-none focus-visible:ring-2 focus-visible:ring-ring sm:p-6"
            >
                <div>
                    <p class="text-[13px] font-medium text-primary">
                        {{ work.type }}
                    </p>
                    <h3 class="mt-2 text-lg leading-[1.4] font-bold text-highlighted transition-colors group-hover:text-primary">
                        {{ work.title }}
                    </h3>
                    <p class="mt-2 line-clamp-2 text-sm leading-6 text-muted">
                        {{ work.description }}
                    </p>
                </div>

                <div class="mt-6 flex items-center justify-between gap-3 border-t border-default pt-4">
                    <div v-if="creatorsByKey.get(work.author)" class="flex min-w-0 items-center gap-2">
                        <CreatorAvatar :creator="creatorsByKey.get(work.author)!" size="xs" class="shrink-0" />
                        <span class="truncate text-[13px] text-muted">{{ creatorsByKey.get(work.author)!.name }}</span>
                    </div>
                    <IconArrowRight aria-hidden="true" class="size-4 shrink-0 text-muted transition-transform group-hover:translate-x-1 group-hover:text-primary" />
                </div>
            </SiteLink>
        </div>

        <div v-if="creators.length" class="mt-10 grid gap-6 border-t border-default pt-7 md:grid-cols-[15rem_minmax(0,1fr)] md:items-start md:gap-14">
            <div class="text-sm leading-6 text-muted">
                <p class="font-semibold text-highlighted">
                    出品与维护
                </p>
                <p class="mt-1">
                    由两位在职前端开发者共同记录与打磨。
                </p>
            </div>

            <div class="grid gap-4 sm:grid-cols-2">
                <article
                    v-for="creator in creators"
                    :key="creator.stem"
                    class="ch-panel flex min-w-0 items-center justify-between gap-4 p-4"
                >
                    <div class="flex min-w-0 items-center gap-3.5">
                        <CreatorAvatar :creator="creator" size="md" class="shrink-0" />
                        <div class="min-w-0">
                            <h3 class="truncate text-base font-bold text-highlighted">
                                {{ creator.name }}
                            </h3>
                            <p class="truncate text-[13px] text-muted">
                                {{ creator.role }}
                            </p>
                        </div>
                    </div>

                    <div class="flex shrink-0 items-center gap-x-3 text-[13px]">
                        <SiteLink
                            :to="{ path: '/works', query: { author: creator.slug } }"
                            :aria-label="`查看 ${creator.name} 的作品`"
                            class="inline-flex min-h-11 items-center gap-1 font-medium text-highlighted outline-none transition-colors hover:text-primary focus-visible:ring-2 focus-visible:ring-ring"
                        >
                            作品
                            <IconArrowRight aria-hidden="true" class="size-3.5" />
                        </SiteLink>
                        <SiteLink
                            :to="creator.href"
                            target="_blank"
                            rel="noopener noreferrer"
                            :aria-label="`${creator.name} 的${profileLabel(creator.href)}（新窗口打开）`"
                            class="inline-flex min-h-11 items-center gap-1 text-muted outline-none transition-colors hover:text-highlighted focus-visible:ring-2 focus-visible:ring-ring"
                        >
                            {{ profileLabel(creator.href) }}
                            <IconArrowUpRight aria-hidden="true" class="size-3.5" />
                        </SiteLink>
                    </div>
                </article>
            </div>
        </div>
    </section>
</template>
