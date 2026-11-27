<script lang="ts" setup>
import IconArrowRight from '~icons/tabler/arrow-right'

const modules = [
    {
        number: '01',
        title: '构建现场',
        to: { path: '/videos', query: { category: '构建现场' } },
        subtitle: '拆解真实项目里的架构取舍与开发难题',
    },
    {
        number: '02',
        title: '工具雷达',
        to: { path: '/videos', query: { category: '工具雷达' } },
        subtitle: '发现趁手的开源工具、插件与工作流',
    },
    {
        number: '03',
        title: '编程技巧',
        to: { path: '/videos', query: { category: '编程技巧' } },
        subtitle: '解决日常编码里反复遇到的具体问题',
    },
]
</script>

<template>
    <section class="my-14 md:my-20" aria-labelledby="about-channels-heading">
        <SectionHeading title="节目频道" title-id="about-channels-heading">
            <SiteLink to="/videos" class="group inline-flex min-h-11 items-center gap-2 text-sm text-muted outline-none transition-colors hover:text-highlighted focus-visible:ring-2 focus-visible:ring-ring">
                全部视频 <IconArrowRight aria-hidden="true" class="size-4 transition-transform group-hover:translate-x-1" />
            </SiteLink>
        </SectionHeading>
        <p class="mb-8 max-w-2xl text-base leading-8 text-muted">
            用视频演示真实开发过程，从项目实践到日常技巧。<SiteLink to="/news" class="inline-flex min-h-6 items-center underline decoration-default underline-offset-4 outline-none transition-colors hover:text-primary focus-visible:ring-2 focus-visible:ring-ring">
                技术速报
            </SiteLink>则同步记录框架、工具与开源动态。
        </p>
        <ul class="grid divide-y divide-default border-y border-default md:grid-cols-3 md:divide-x md:divide-y-0">
            <li v-for="(module, index) in modules" :key="module.title" class="min-w-0">
                <SiteLink
                    :to="module.to"
                    class="content-link group flex h-full flex-col justify-between py-6 outline-none transition-colors hover:bg-elevated/45 focus-visible:bg-elevated/45 focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring md:px-6 md:py-7"
                    :class="[index === 0 ? 'md:pl-0' : '', index === modules.length - 1 ? 'md:pr-0' : '']"
                >
                    <div>
                        <span class="font-mono text-2xl leading-none font-light text-muted tabular-nums transition-colors group-hover:text-primary">
                            {{ module.number }}
                        </span>
                        <h3 class="mt-4 flex items-center justify-between gap-3 text-xl leading-7 font-bold text-highlighted transition-colors group-hover:text-primary">
                            {{ module.title }}
                            <IconArrowRight aria-hidden="true" class="size-4 shrink-0 text-muted transition-transform group-hover:translate-x-1 group-hover:text-primary" />
                        </h3>
                        <p class="mt-2.5 text-sm leading-7 text-muted">
                            {{ module.subtitle }}
                        </p>
                    </div>
                </SiteLink>
            </li>
        </ul>
    </section>
</template>
