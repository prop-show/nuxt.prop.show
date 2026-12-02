<script setup lang="ts">
import type { Props } from '@/pages/series/yisi.server'
import type { SeriesProgress } from '@/utils/series-progress'
import IconRouteOff from '~icons/tabler/route-off'
import SeriesYisiHero from '@/pages/series/_components/YisiHero.vue'
import VideoList from '@/pages/videos/_components/List.vue'
import { seriesConfig } from '@/series-config'
import { readSeriesProgress } from '@/utils/series-progress'

defineProps<Props>()

const progress = ref<SeriesProgress>({ visited: [] })
const visitedSet = computed(() => new Set(progress.value.visited))

onMounted(() => {
    progress.value = readSeriesProgress()
})
</script>

<template>
    <main>
        <SeriesYisiHero :count="seriesVideos.length" :progress />

        <section v-if="pending" id="curriculum" class="mt-10 mb-8 md:mt-16 md:mb-10">
            <div class="mb-6 flex items-end justify-between gap-3">
                <UiSkeleton class="h-8 w-44 lg:h-9" />
                <UiSkeleton class="h-5 w-24" />
            </div>
            <div class="ch-panel overflow-hidden">
                <div class="flex items-center justify-between border-b border-default bg-elevated/60 px-5 py-2.5">
                    <UiSkeleton class="h-4 w-20" />
                    <UiSkeleton class="h-4 w-10" />
                </div>
                <div v-for="index in 5" :key="index" class="grid gap-y-2 border-b border-default px-5 py-4 last:border-b-0 md:grid-cols-[4.5rem_minmax(0,1fr)_auto] md:items-center md:gap-x-6">
                    <UiSkeleton class="h-4 w-12" />
                    <UiSkeleton class="h-6 w-3/5" />
                    <div class="flex gap-4">
                        <UiSkeleton class="h-4 w-16" />
                        <UiSkeleton class="h-4 w-16" />
                    </div>
                </div>
            </div>
        </section>

        <UiEmpty v-else-if="!seriesVideos.length" id="curriculum" class="my-8 md:my-10">
            <UiEmptyHeader>
                <UiEmptyMedia variant="icon">
                    <IconRouteOff aria-hidden="true" />
                </UiEmptyMedia>
                <UiEmptyTitle>系列内容暂不可用</UiEmptyTitle>
                <UiEmptyDescription>请稍后再来查看课程目录。</UiEmptyDescription>
            </UiEmptyHeader>
        </UiEmpty>

        <VideoList
            v-else
            id="curriculum"
            :videos="seriesVideos"
            :total="seriesVideos.length"
            title="完整课程目录"
            unit="集"
            numbering="series"
            index
            :phases="seriesConfig.yisi.phases"
            :show-phase-nav="false"
            :visited-paths="visitedSet"
        />
    </main>
</template>
