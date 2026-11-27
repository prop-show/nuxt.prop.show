<script setup lang="ts">
import type { Props } from '@/pages/news/index.server'
import IconHourglassEmpty from '~icons/tabler/hourglass-empty'
import NewsHero from '@/pages/news/_components/Hero.vue'
import NewsLine from '@/pages/news/_components/Line.vue'

defineProps<Props>()
</script>

<template>
    <main>
        <NewsHero />

        <section v-if="pending" class="mt-8 mb-8 md:mt-10 md:mb-10" aria-label="正在加载速报">
            <div class="mb-6">
                <UiSkeleton class="h-4 w-20" />
            </div>

            <div class="border-y border-default">
                <div v-for="index in 4" :key="index" class="grid gap-y-2 border-b border-default py-6 last:border-b-0 sm:grid-cols-[7.5rem_minmax(0,1fr)_1.25rem] sm:gap-x-6 sm:py-7">
                    <UiSkeleton class="h-5 w-24" />
                    <div class="min-w-0">
                        <UiSkeleton class="h-[31px] w-3/5" />
                        <div class="mt-2 space-y-2 py-1.5">
                            <UiSkeleton class="h-5 w-full" />
                            <UiSkeleton class="h-5 w-4/5" />
                        </div>
                    </div>
                    <UiSkeleton class="hidden size-4 sm:block" />
                </div>
            </div>
        </section>

        <UiEmpty v-else-if="!newsPage.total" class="my-20">
            <UiEmptyHeader>
                <UiEmptyMedia variant="icon">
                    <IconHourglassEmpty aria-hidden="true" />
                </UiEmptyMedia>
                <UiEmptyTitle>暂无速报</UiEmptyTitle>
                <UiEmptyDescription>新内容还在路上。</UiEmptyDescription>
            </UiEmptyHeader>
        </UiEmpty>

        <template v-else>
            <NewsLine :news="newsPage.news" :total="newsPage.total" />
            <ContentPagination
                :page="currentPage"
                :page-size="paginationPageSize"
                :total="newsPage.total"
                base-path="/news"
            />
        </template>
    </main>
</template>
