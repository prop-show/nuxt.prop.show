<script lang="ts" setup>
const missions = [
    {
        number: '01',
        title: '从实践出发',
        content: '从项目与协作中选题，分享验证过的方法与适用范围。',
    },
    {
        number: '02',
        title: '把原理讲清楚',
        content: '演示怎么写，也说明解决了什么、做了哪些取舍。',
    },
    {
        number: '03',
        title: '持续记录',
        content: '记录新工具与新变化，也回顾值得反复学习的基础知识。',
    },
    {
        number: '04',
        title: '欢迎不同声音',
        content: '讨论不同经验、观点与技术路线，不求唯一答案。',
    },
]
</script>

<template>
    <section class="my-14 grid gap-8 border-t border-default pt-12 md:my-20 lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-14" aria-labelledby="about-mission-heading">
        <div>
            <h2 id="about-mission-heading" class="text-2xl leading-[1.3] font-bold tracking-tight lg:text-3xl">
                制作原则
            </h2>
            <p class="mt-3 text-sm leading-7 text-muted">
                我们做视频、写速报和开源小工具时一直守着的四条底线。
            </p>
        </div>

        <dl class="grid gap-x-10 gap-y-8 sm:grid-cols-2">
            <div v-for="mission in missions" :key="mission.title" class="border-t border-default pt-5">
                <span class="font-mono text-xs text-muted tabular-nums">{{ mission.number }}</span>
                <dt class="mt-2 text-lg leading-7 font-bold text-highlighted">
                    {{ mission.title }}
                </dt>
                <dd class="mt-2 text-sm leading-7 text-muted sm:text-base sm:leading-8">
                    {{ mission.content }}
                </dd>
            </div>
        </dl>
    </section>
</template>
