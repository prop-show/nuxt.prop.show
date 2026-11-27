<template>
    <div aria-hidden="true" class="flow-root">
        <div class="pt-6 pb-14 sm:pt-8 sm:pb-20">
            <div class="flex flex-wrap items-center justify-between gap-4 border-b border-default pb-4">
                <UiSkeleton class="h-5 w-60 max-w-full" />
                <UiSkeleton class="h-4 w-44" />
            </div>
            <div class="grid gap-10 border-b border-default py-10 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] lg:gap-0 lg:py-12">
                <div class="flex flex-col justify-between lg:border-r lg:border-default lg:pr-12">
                    <div>
                        <UiSkeleton class="h-5 w-44" />
                        <UiSkeleton class="mt-5 h-11 w-4/5 sm:h-12" />
                        <div class="mt-5 max-w-xl space-y-2.5">
                            <UiSkeleton class="h-4 w-full" />
                            <UiSkeleton class="h-4 w-3/4" />
                        </div>
                    </div>
                    <div class="mt-8 flex flex-wrap gap-3">
                        <UiSkeleton class="h-12 w-36 rounded-none" />
                        <UiSkeleton class="h-11 w-24" />
                    </div>
                </div>
                <div class="flex flex-col justify-between gap-6 bg-primary p-6 sm:p-8 lg:ml-12">
                    <div>
                        <div class="flex justify-between">
                            <UiSkeleton class="h-4 w-24 bg-black/15" />
                            <UiSkeleton class="h-4 w-16 bg-black/20" />
                        </div>
                        <UiSkeleton class="mt-3 h-7 w-4/5 bg-black/20" />
                        <div class="mt-3 space-y-2">
                            <UiSkeleton class="h-3.5 w-full bg-black/15" />
                            <UiSkeleton class="h-3.5 w-4/5 bg-black/15" />
                        </div>
                        <div class="mt-5 flex flex-wrap gap-1.5">
                            <UiSkeleton v-for="phase in 5" :key="phase" class="h-6 w-16 rounded-none bg-black/10" />
                        </div>
                    </div>
                    <UiSkeleton class="h-6 w-full bg-black/20" />
                </div>
            </div>
        </div>

        <div class="space-y-16 lg:space-y-24">
            <div>
                <div class="mb-6 flex items-end justify-between">
                    <UiSkeleton class="h-8 w-28" />
                    <UiSkeleton class="h-5 w-24" />
                </div>
                <div class="grid divide-y divide-default border-y border-default md:grid-cols-3 md:divide-x md:divide-y-0">
                    <div v-for="card in 3" :key="card" class="py-6 md:px-6 md:py-7 md:first:pl-0 md:last:pr-0">
                        <div class="flex items-baseline justify-between">
                            <UiSkeleton class="h-8 w-10" />
                            <UiSkeleton class="h-4 w-16" />
                        </div>
                        <UiSkeleton class="mt-4 h-6 w-4/5" />
                        <div class="mt-3 space-y-2">
                            <UiSkeleton class="h-4 w-full" />
                            <UiSkeleton class="h-4 w-3/4" />
                        </div>
                        <div class="mt-6 flex justify-between">
                            <UiSkeleton class="h-4 w-28" />
                            <UiSkeleton class="size-4" />
                        </div>
                    </div>
                </div>
            </div>

            <div class="grid gap-8 lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-14">
                <div class="space-y-3">
                    <UiSkeleton class="h-8 w-28" />
                    <UiSkeleton class="h-4 w-full" />
                    <UiSkeleton class="h-4 w-3/4" />
                </div>
                <div class="border-y border-default">
                    <div v-for="row in 3" :key="row" class="grid gap-y-2 border-b border-default py-5 last:border-b-0 sm:grid-cols-[6.75rem_minmax(0,1fr)_1.25rem] sm:gap-x-5">
                        <UiSkeleton class="h-4 w-20" />
                        <div class="space-y-2">
                            <UiSkeleton class="h-5 w-3/4" />
                            <UiSkeleton class="h-4 w-full" />
                        </div>
                    </div>
                </div>
            </div>

            <div>
                <div class="mb-6 flex items-end justify-between">
                    <UiSkeleton class="h-8 w-28" />
                    <UiSkeleton class="h-5 w-36" />
                </div>
                <div class="grid gap-5 md:grid-cols-3">
                    <div v-for="work in 3" :key="work" class="bg-elevated/55 p-6">
                        <UiSkeleton class="h-3.5 w-16" />
                        <UiSkeleton class="mt-2 h-6 w-2/3" />
                        <UiSkeleton class="mt-3 h-4 w-full" />
                        <div class="mt-6 flex justify-between pt-2">
                            <UiSkeleton class="h-5 w-24" />
                            <UiSkeleton class="size-4" />
                        </div>
                    </div>
                </div>
                <div class="mt-10 grid gap-6 border-t border-default pt-7 md:grid-cols-[15rem_minmax(0,1fr)] md:items-start md:gap-14">
                    <div class="space-y-2">
                        <UiSkeleton class="h-4 w-20" />
                        <UiSkeleton class="h-4 w-48 max-w-full" />
                    </div>
                    <div class="grid gap-6 sm:grid-cols-2 sm:gap-8">
                        <div v-for="creator in 2" :key="creator" class="flex items-center justify-between gap-4">
                            <div class="flex items-center gap-3.5">
                                <UiSkeleton class="size-12 shrink-0 rounded-sm" />
                                <div class="space-y-2">
                                    <UiSkeleton class="h-4 w-20" />
                                    <UiSkeleton class="h-3.5 w-32" />
                                </div>
                            </div>
                            <UiSkeleton class="h-4 w-20" />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>
