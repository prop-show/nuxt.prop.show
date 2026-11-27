<template>
    <header class="mt-8 mb-6 flex flex-col gap-4 border-b border-default pb-6 md:mt-12 md:mb-8 md:flex-row md:items-end md:justify-between md:pb-8">
        <div>
            <!-- impeccable-disable-next-line design-system-font-size — 32/40/48 是 DESIGN.md 记录的 Page Title 响应式三档 -->
            <h1 class="text-[2rem] leading-[1.2] font-bold tracking-[-0.025em] sm:text-[2.5rem] lg:text-5xl">
                设计资产
            </h1>
            <p class="mt-3 max-w-2xl text-base leading-7 text-muted">
                下载 prop.show 标志，复制品牌色，了解使用规则。
            </p>
        </div>
        <nav aria-label="设计资产目录" class="flex flex-wrap gap-x-6 gap-y-1 text-sm text-muted">
            <a
                v-for="item in [['logo-assets-heading', '下载标志'], ['brand-colors-heading', '品牌色'], ['usage-rules-heading', '使用规则']]"
                :key="item[0]"
                :href="`#${item[0]}`"
                class="inline-flex min-h-11 items-center outline-none transition-colors hover:text-highlighted focus-visible:ring-2 focus-visible:ring-ring"
            >
                {{ item[1] }}
            </a>
        </nav>
    </header>
</template>
