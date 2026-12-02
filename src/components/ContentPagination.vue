<script setup lang="ts">
import IconChevronLeft from '~icons/tabler/chevron-left'
import IconChevronRight from '~icons/tabler/chevron-right'
import IconChevronsLeft from '~icons/tabler/chevrons-left'
import IconChevronsRight from '~icons/tabler/chevrons-right'
import IconDots from '~icons/tabler/dots'
import SiteLink from '@/components/SiteLink.vue'
import { Pagination, PaginationContent, PaginationEllipsis, PaginationFirst, PaginationItem, PaginationLast, PaginationNext, PaginationPrevious } from '@/components/ui/pagination'
import { resolveLink } from '@/navigation'

const props = defineProps<{
    page: number
    pageSize: number
    total: number
    basePath: string
    query?: Record<string, string>
}>()

const totalPages = computed(() => Math.ceil(props.total / props.pageSize))

function pageLink(page: number) {
    const query: Record<string, string | number> = { ...props.query }

    if (page > 1)
        query.page = page
    else
        delete query.page

    return resolveLink({ path: props.basePath, query })
}
</script>

<template>
    <div v-if="total > pageSize" class="mt-8 flex flex-col items-center justify-between gap-4 border-t border-default pt-5 sm:flex-row">
        <div class="font-mono text-[13px] tabular-nums text-muted">
            第 {{ page }} / {{ totalPages }} 页
        </div>

        <Pagination class="mx-0 w-auto" :page="page" :total="total" :items-per-page="pageSize" :sibling-count="1" show-edges aria-label="内容分页">
            <PaginationContent v-slot="{ items }" class="flex flex-wrap items-center justify-center gap-1">
                <PaginationFirst as-child class="hidden size-11 items-center justify-center rounded-md border border-transparent text-muted outline-none transition-colors hover:border-default hover:bg-card hover:text-highlighted focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-35 sm:inline-flex" aria-label="首页">
                    <component
                        :is="page === 1 ? 'button' : SiteLink"
                        preserve-scroll
                        :to="page === 1 ? undefined : pageLink(1)"
                        :disabled="page === 1"
                        :aria-disabled="page === 1 || undefined"
                        :aria-current="undefined"
                    >
                        <IconChevronsLeft aria-hidden="true" class="size-4" />
                    </component>
                </PaginationFirst>
                <PaginationPrevious as-child class="inline-flex size-11 items-center justify-center rounded-md border border-transparent text-muted outline-none transition-colors hover:border-default hover:bg-card hover:text-highlighted focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-35" aria-label="上一页">
                    <component
                        :is="page === 1 ? 'button' : SiteLink"
                        preserve-scroll
                        :to="page === 1 ? undefined : pageLink(page - 1)"
                        :disabled="page === 1"
                        :aria-disabled="page === 1 || undefined"
                        :aria-current="undefined"
                        rel="prev"
                    >
                        <IconChevronLeft aria-hidden="true" class="size-4" />
                    </component>
                </PaginationPrevious>
                <template v-for="(item, index) in items" :key="index">
                    <PaginationItem
                        v-if="item.type === 'page'"
                        as-child
                        :value="item.value"
                        class="inline-flex size-11 items-center justify-center rounded-md font-mono text-sm tabular-nums outline-none transition-colors focus-visible:ring-2 focus-visible:ring-ring"
                        :class="item.value === page ? 'bg-primary font-bold text-primary-foreground' : 'border border-transparent text-muted hover:border-default hover:bg-card hover:text-highlighted'"
                        :aria-label="`第 ${item.value} 页`"
                    >
                        <SiteLink :to="pageLink(item.value)" preserve-scroll :aria-current="item.value === page ? 'page' : undefined">
                            {{ item.value }}
                        </SiteLink>
                    </PaginationItem>
                    <PaginationEllipsis v-else :index="index" class="hidden size-11 items-center justify-center text-muted sm:flex" aria-label="更多页码">
                        <IconDots aria-hidden="true" class="size-4" />
                    </PaginationEllipsis>
                </template>
                <PaginationNext as-child class="inline-flex size-11 items-center justify-center rounded-md border border-transparent text-muted outline-none transition-colors hover:border-default hover:bg-card hover:text-highlighted focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-35" aria-label="下一页">
                    <component
                        :is="page === totalPages ? 'button' : SiteLink"
                        preserve-scroll
                        :to="page === totalPages ? undefined : pageLink(page + 1)"
                        :disabled="page === totalPages"
                        :aria-disabled="page === totalPages || undefined"
                        :aria-current="undefined"
                        rel="next"
                    >
                        <IconChevronRight aria-hidden="true" class="size-4" />
                    </component>
                </PaginationNext>
                <PaginationLast as-child class="hidden size-11 items-center justify-center rounded-md border border-transparent text-muted outline-none transition-colors hover:border-default hover:bg-card hover:text-highlighted focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-35 sm:inline-flex" aria-label="末页">
                    <component
                        :is="page === totalPages ? 'button' : SiteLink"
                        preserve-scroll
                        :to="page === totalPages ? undefined : pageLink(totalPages)"
                        :disabled="page === totalPages"
                        :aria-disabled="page === totalPages || undefined"
                        :aria-current="undefined"
                    >
                        <IconChevronsRight aria-hidden="true" class="size-4" />
                    </component>
                </PaginationLast>
            </PaginationContent>
        </Pagination>
    </div>
</template>
