<script setup lang="ts">
defineProps<{ path: string }>()
</script>

<template>
    <div aria-hidden="true" class="flow-root">
        <div class="mt-8 mb-6 flex flex-col gap-3 border-b border-default pb-6 sm:flex-row sm:items-end sm:justify-between md:mt-12 md:mb-8 md:pb-8">
            <UiSkeleton class="h-[39px] w-40 sm:h-12 lg:h-[58px]" />
            <UiSkeleton class="h-4 w-64 max-w-full" />
        </div>
        <div v-if="path === '/videos'">
            <div class="ch-panel mb-6 px-5 py-3.5">
                <UiSkeleton class="h-5 w-72 max-w-full" />
            </div>
            <div class="flex min-h-11 flex-wrap items-center justify-between gap-4 border-b border-default">
                <div class="flex flex-wrap items-center gap-5">
                    <UiSkeleton v-for="category in 4" :key="category" class="h-4 w-16" />
                </div>
                <UiSkeleton class="h-4 w-16" />
            </div>
        </div>
        <div v-else-if="path === '/works' || path === '/news'">
            <div class="flex min-h-11 flex-wrap items-center gap-6 border-b border-default">
                <UiSkeleton v-for="tab in 3" :key="tab" class="h-4 w-20" />
            </div>
        </div>

        <div :class="path === '/news' ? 'mt-8 mb-8 md:mt-10 md:mb-10' : 'mt-10 mb-8 md:mt-16 md:mb-10'">
            <div class="mb-6">
                <UiSkeleton class="h-4 w-28" />
            </div>

            <div v-if="path === '/works'" class="grid gap-5 md:grid-cols-2">
                <div v-for="card in 4" :key="card" class="ch-panel flex flex-col justify-between p-6 sm:p-7">
                    <div>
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

            <div v-else class="ch-panel overflow-hidden">
                <div
                    v-for="row in 4"
                    :key="row"
                    class="grid gap-y-2 border-b border-default px-5 py-6 last:border-0 sm:px-6 sm:py-7"
                    :class="path === '/videos' ? 'gap-x-6 sm:grid-cols-[4.5rem_minmax(0,1fr)] sm:items-start' : 'sm:grid-cols-[7.5rem_minmax(0,1fr)_1.25rem] sm:items-baseline sm:gap-x-6'"
                >
                    <div v-if="path === '/videos'" class="flex items-baseline gap-1.5 sm:flex-col sm:gap-1 sm:pt-0.5">
                        <UiSkeleton class="h-8 w-10" />
                        <UiSkeleton class="h-3 w-4" />
                    </div>
                    <UiSkeleton v-else class="h-4 w-24" />
                    <div>
                        <div class="flex min-h-[31px] items-center">
                            <UiSkeleton class="h-[22px] w-3/4" />
                        </div>
                        <div v-if="path === '/videos'" class="mt-2 flex h-6 items-center">
                            <UiSkeleton class="h-3.5 w-44 max-w-full" />
                        </div>
                        <div class="mt-2">
                            <div v-for="line in 2" :key="line" class="flex h-7 items-center">
                                <UiSkeleton class="h-4" :class="line === 2 ? 'w-3/5' : 'w-full'" />
                            </div>
                        </div>
                        <div v-if="path === '/videos'" class="mt-3 flex h-6 items-center gap-3">
                            <UiSkeleton class="h-3.5 w-20" /><UiSkeleton class="h-3.5 w-24" />
                        </div>
                    </div>
                    <UiSkeleton v-if="path === '/news'" class="hidden size-4 sm:block" />
                </div>
            </div>

            <div class="mt-8 flex flex-col items-center justify-between gap-4 border-t border-default pt-5 sm:flex-row">
                <UiSkeleton class="h-4 w-24" />
                <div class="flex items-center gap-1">
                    <UiSkeleton v-for="page in 5" :key="page" class="size-11 rounded-md" />
                </div>
            </div>
        </div>
    </div>
</template>
