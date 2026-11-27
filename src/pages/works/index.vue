<script setup lang="ts">
import type { Props } from '@/pages/works/index.server'
import IconAlertTriangle from '~icons/tabler/alert-triangle'
import IconArchiveOff from '~icons/tabler/archive-off'
import IconUserSearch from '~icons/tabler/user-search'
import WorkArchiveFilters from '@/pages/works/_components/ArchiveFilters.vue'
import WorkHero from '@/pages/works/_components/Hero.vue'
import WorkList from '@/pages/works/_components/List.vue'

defineProps<Props>()
</script>

<template>
    <main>
        <WorkHero />

        <section v-if="pending" aria-label="正在加载作品">
            <div class="flex flex-wrap items-center gap-6 border-b border-default pb-2">
                <UiSkeleton class="h-5 w-20" />
                <UiSkeleton class="h-5 w-24" />
                <UiSkeleton class="h-5 w-28" />
            </div>

            <div class="mt-10 mb-8 md:mt-16 md:mb-10">
                <div class="mb-6">
                    <UiSkeleton class="h-4 w-24" />
                </div>
                <div class="grid gap-5 md:grid-cols-2">
                    <div v-for="index in 4" :key="index" class="flex flex-col justify-between bg-elevated/55 p-6 sm:p-7">
                        <div class="min-w-0">
                            <UiSkeleton class="h-4 w-16" />
                            <UiSkeleton class="mt-2 h-7 w-3/5" />
                            <div class="mt-3 space-y-2">
                                <UiSkeleton class="h-4 w-full" />
                                <UiSkeleton class="h-4 w-4/5" />
                            </div>
                            <UiSkeleton class="mt-4 h-6 w-36" />
                        </div>
                        <div class="mt-6 flex items-center justify-between border-t border-default pt-4">
                            <div class="flex items-center gap-3">
                                <UiSkeleton class="size-10 shrink-0" />
                                <div class="space-y-1.5">
                                    <UiSkeleton class="h-4 w-20" />
                                    <UiSkeleton class="h-3.5 w-28" />
                                </div>
                            </div>
                            <UiSkeleton class="size-5" />
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <UiAlert
            v-else-if="error"
            class="my-20"
            variant="destructive"
        >
            <IconAlertTriangle aria-hidden="true" />
            <UiAlertTitle>作品加载失败</UiAlertTitle>
            <UiAlertDescription>刷新页面重试。</UiAlertDescription>
        </UiAlert>

        <UiEmpty
            v-else-if="!archive.works.length"
            class="my-20"
        >
            <UiEmptyHeader>
                <UiEmptyMedia variant="icon">
                    <IconArchiveOff aria-hidden="true" />
                </UiEmptyMedia>
                <UiEmptyTitle>暂无团队作品</UiEmptyTitle>
                <UiEmptyDescription>作品整理中。</UiEmptyDescription>
            </UiEmptyHeader>
        </UiEmpty>

        <template v-else>
            <WorkArchiveFilters
                :creators="archive.creators"
                :works="archive.works"
                :active-author="activeAuthor"
                :result-count="filteredWorks.length"
            />

            <UiEmpty
                v-if="!filteredWorks.length"
                class="my-20"
            >
                <UiEmptyHeader>
                    <UiEmptyMedia variant="icon">
                        <IconUserSearch aria-hidden="true" />
                    </UiEmptyMedia>
                    <UiEmptyTitle>没有匹配的作品</UiEmptyTitle>
                    <UiEmptyDescription>试试其他成员，或清除筛选。</UiEmptyDescription>
                </UiEmptyHeader>
                <UiEmptyContent>
                    <UiButton to="/works" variant="outline">
                        清除筛选
                    </UiButton>
                </UiEmptyContent>
            </UiEmpty>

            <template v-else>
                <WorkList
                    :works="paginated"
                    :creators="archive.creators"
                    :total="filteredWorks.length"
                />
                <ContentPagination
                    :page="currentPage"
                    :page-size="pageSize"
                    :total="filteredWorks.length"
                    base-path="/works"
                    :query="paginationQuery"
                />
            </template>
        </template>
    </main>
</template>
