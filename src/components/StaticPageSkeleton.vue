<script setup lang="ts">
defineProps<{ path: string }>()
</script>

<template>
    <div class="flow-root" aria-hidden="true">
        <div v-if="path === '/about'">
            <header class="mt-8 mb-6 flex flex-col gap-3 border-b border-default pb-6 sm:flex-row sm:items-end sm:justify-between md:mt-12 md:mb-8 md:pb-8">
                <UiSkeleton class="h-9 w-56 max-w-full sm:h-11 lg:h-12" />
                <UiSkeleton class="h-4 w-72 max-w-full" />
            </header>

            <section class="my-12 md:my-16">
                <div class="mb-6 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
                    <UiSkeleton class="h-7 w-24 lg:h-8" />
                    <UiSkeleton class="h-5 w-44" />
                </div>
                <div class="grid gap-5 md:grid-cols-2">
                    <div v-for="creator in 2" :key="creator" class="ch-panel flex min-w-0 items-start gap-4 p-6 sm:p-7">
                        <UiSkeleton class="size-18 shrink-0 rounded-sm" />
                        <div class="min-w-0 flex-1 space-y-2.5">
                            <UiSkeleton class="h-6 w-28" />
                            <UiSkeleton class="h-4 w-40 max-w-full" />
                            <UiSkeleton class="h-5 w-36" />
                        </div>
                    </div>
                </div>
            </section>

            <section class="my-14 md:my-20">
                <div class="mb-6 flex justify-between">
                    <UiSkeleton class="h-7 w-24 lg:h-8" />
                    <UiSkeleton class="h-5 w-20" />
                </div>
                <UiSkeleton class="mb-8 h-5 w-96 max-w-full" />
                <div class="grid gap-4 md:grid-cols-3">
                    <div v-for="channel in 3" :key="channel" class="ch-panel p-6">
                        <UiSkeleton class="h-6 w-8" />
                        <UiSkeleton class="mt-4 h-6 w-24" />
                        <UiSkeleton class="mt-3 h-4 w-full" />
                    </div>
                </div>
            </section>

            <section class="my-14 grid gap-8 border-t border-default pt-12 md:my-20 lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-14">
                <div class="space-y-3">
                    <UiSkeleton class="h-7 w-24 lg:h-8" />
                    <UiSkeleton class="h-4 w-full" />
                </div>
                <div class="grid gap-4 sm:grid-cols-2">
                    <div v-for="principle in 4" :key="principle" class="ch-panel p-5 sm:p-6">
                        <UiSkeleton class="h-3.5 w-6" />
                        <UiSkeleton class="mt-2 h-6 w-28" />
                        <UiSkeleton class="mt-2 h-4 w-full" />
                    </div>
                </div>
            </section>
        </div>

        <div v-else-if="path === '/design-assets'">
            <header class="mt-8 mb-6 flex flex-col gap-4 border-b border-default pb-6 md:mt-12 md:mb-8 md:flex-row md:items-end md:justify-between md:pb-8">
                <div class="space-y-3">
                    <UiSkeleton class="h-9 w-36 sm:h-11 lg:h-12" />
                    <UiSkeleton class="h-4 w-80 max-w-full" />
                </div>
                <div class="flex gap-6">
                    <UiSkeleton v-for="item in 3" :key="item" class="h-4 w-14" />
                </div>
            </header>

            <section class="my-12 md:my-16">
                <div class="mb-6 flex justify-between">
                    <UiSkeleton class="h-7 w-28 lg:h-8" />
                    <UiSkeleton class="h-4 w-28" />
                </div>
                <div class="grid gap-6 md:grid-cols-2">
                    <div v-for="surface in ['bg-white', 'bg-[#0D0D0E]']" :key="surface" class="ch-panel min-w-0 overflow-hidden">
                        <div class="flex min-h-56 items-center justify-center border-b border-default p-8 sm:min-h-64" :class="surface">
                            <UiSkeleton class="size-36 rounded-sm bg-neutral-200 sm:size-40" :class="surface !== 'bg-white' ? 'bg-neutral-800' : ''" />
                        </div>
                        <div class="p-5 sm:p-6">
                            <UiSkeleton class="h-6 w-28" />
                            <UiSkeleton class="mt-2 h-4 w-48" />
                            <div class="mt-5 grid gap-3 sm:grid-cols-2">
                                <UiSkeleton class="h-12 w-full rounded-md" />
                                <UiSkeleton class="h-12 w-full rounded-md" />
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section class="my-12 md:my-16">
                <div class="mb-6 flex justify-between">
                    <UiSkeleton class="h-7 w-24 lg:h-8" />
                    <UiSkeleton class="h-4 w-56 max-w-full" />
                </div>
                <div class="ch-panel overflow-hidden divide-y divide-default">
                    <div v-for="color in 4" :key="color" class="grid w-full sm:grid-cols-[6.5rem_minmax(0,1fr)_auto]">
                        <UiSkeleton class="min-h-20 rounded-none sm:min-h-32" />
                        <div class="flex flex-col justify-center space-y-2.5 px-5 py-5">
                            <UiSkeleton class="h-5 w-32" />
                            <UiSkeleton class="h-4 w-full" />
                            <UiSkeleton class="h-3.5 w-28" />
                        </div>
                        <div class="flex items-center justify-between gap-6 border-t border-default px-5 py-4 sm:border-t-0 sm:px-6">
                            <UiSkeleton class="h-4 w-16" />
                            <UiSkeleton class="size-5" />
                        </div>
                    </div>
                </div>
            </section>

            <section class="my-12 md:my-16">
                <UiSkeleton class="mb-6 h-7 w-24 lg:h-8" />
                <div class="grid gap-4 md:grid-cols-2">
                    <div v-for="rule in 4" :key="rule" class="ch-panel p-6">
                        <div class="flex justify-between">
                            <UiSkeleton class="size-9 rounded-sm" />
                            <UiSkeleton class="h-5 w-8 rounded-sm" />
                        </div>
                        <UiSkeleton class="mt-4 h-6 w-28" />
                        <UiSkeleton class="mt-3 h-4 w-full" />
                    </div>
                </div>
            </section>
        </div>

        <div v-else-if="path === '/series/yisi'">
            <header class="grid gap-10 border-b border-default pt-8 pb-10 md:pt-12 md:pb-12 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] lg:gap-0">
                <div class="flex flex-col justify-between lg:border-r lg:border-default lg:pr-12">
                    <div>
                        <UiSkeleton class="h-5 w-48" />
                        <UiSkeleton class="mt-5 h-10 w-4/5 lg:h-12" />
                        <div class="mt-5 space-y-2.5">
                            <UiSkeleton class="h-4 w-full" />
                            <UiSkeleton class="h-4 w-3/4" />
                        </div>
                    </div>
                    <div class="mt-8 flex gap-5">
                        <UiSkeleton class="h-12 w-40 rounded-md" />
                        <UiSkeleton class="h-11 w-28" />
                    </div>
                </div>
                <div class="ch-panel p-6 sm:p-7 lg:ml-12">
                    <UiSkeleton class="h-4 w-24" />
                    <div class="mt-4 space-y-3">
                        <UiSkeleton v-for="phase in 5" :key="phase" class="h-7 w-full" />
                    </div>
                </div>
            </header>

            <section class="mt-10 mb-8 md:mt-16 md:mb-10">
                <div class="mb-6 flex justify-between">
                    <UiSkeleton class="h-7 w-36 lg:h-8" />
                    <UiSkeleton class="h-5 w-24" />
                </div>
                <div class="ch-panel overflow-hidden">
                    <div class="flex items-center justify-between border-b border-default bg-elevated/60 px-5 py-2.5">
                        <UiSkeleton class="h-4 w-20" />
                        <UiSkeleton class="h-4 w-10" />
                    </div>
                    <div v-for="episode in 5" :key="episode" class="grid gap-y-2 border-b border-default px-5 py-4 last:border-b-0 md:grid-cols-[4.5rem_minmax(0,1fr)_auto] md:items-center md:gap-x-6">
                        <UiSkeleton class="h-4 w-12" />
                        <UiSkeleton class="h-5 w-3/5" />
                        <div class="flex gap-4">
                            <UiSkeleton v-for="platform in 3" :key="platform" class="h-4 w-16" />
                        </div>
                    </div>
                </div>
            </section>
        </div>

        <div v-else class="my-12 sm:my-20">
            <div class="border-b border-default pb-8">
                <UiSkeleton class="h-14 w-24" />
                <UiSkeleton class="mt-6 h-10 w-48 lg:h-12" />
                <UiSkeleton class="mt-4 h-5 w-80 max-w-full" />
            </div>
            <div class="mt-8 flex flex-wrap gap-3">
                <UiSkeleton v-for="action in 4" :key="action" class="h-11 w-24" />
            </div>
        </div>
    </div>
</template>
