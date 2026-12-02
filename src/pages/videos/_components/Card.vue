<script lang="ts" setup>
import type { Video } from '@/content'
import IconCheck from '~icons/tabler/check'
import { siteConfig } from '@/site-config'

import { videoEpisode } from '@/utils/video'

const props = withDefaults(defineProps<{
    video: Video
    numbering?: 'global' | 'series'
    /** 系列索引是目录，不是推荐位：不重复每行相同的摘要与分类。 */
    index?: boolean
    /** 本地访问记录标记，仅用于系列目录回访。 */
    visited?: boolean
}>(), {
    numbering: 'global',
    index: false,
    visited: false,
})

const displayEpisode = computed(() => props.numbering === 'series'
    ? videoEpisode(props.video)
    : props.video.order)

// 全局归档里的序号是全局节目号，所以旁边要带上系列自己的集数，避免读成系列集数。
const metaLabel = computed(() => {
    if (props.index)
        return ''

    if (!props.video.series)
        return props.video.category

    const label = `${props.video.category} / ${props.video.series}`

    return props.numbering === 'series'
        ? label
        : `${label} EP.${String(videoEpisode(props.video)).padStart(2, '0')}`
})

const availablePlatforms = computed(() => siteConfig.platforms.filter(platform =>
    props.video.platforms?.[platform.key as keyof NonNullable<Video['platforms']>],
))
</script>

<template>
    <SiteLink
        v-if="index"
        :to="video.path"
        class="content-link group grid gap-y-2 border-b border-default px-5 py-4 outline-none transition-colors last:border-b-0 hover:bg-elevated/60 focus-visible:bg-elevated/60 focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring md:grid-cols-[4.5rem_minmax(0,1fr)_auto] md:items-center md:gap-x-6"
    >
        <span class="inline-flex items-center gap-1.5 font-mono text-[13px] leading-6 text-muted tabular-nums">
            <span>{{ numbering === 'series' ? 'EP.' : '第' }}{{ String(displayEpisode).padStart(2, '0') }}{{ numbering === 'global' ? '期' : '' }}</span>
            <IconCheck v-if="visited" aria-label="已看" title="已看过这一集" class="size-3.5 shrink-0 text-primary" />
        </span>
        <h3 class="min-w-0 text-lg leading-[1.4] font-bold text-highlighted transition-colors group-hover:text-primary sm:text-xl">
            {{ video.title }}
        </h3>
        <div v-if="availablePlatforms.length" class="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[13px] text-muted md:justify-end">
            <span
                v-for="platform in availablePlatforms"
                :key="platform.key"
                class="inline-flex items-center gap-1.5"
            >
                <component :is="platform.icon" class="size-4" aria-hidden="true" />
                {{ platform.name }}
            </span>
        </div>
    </SiteLink>
    <SiteLink
        v-else
        :to="video.path"
        class="content-link group grid gap-x-6 gap-y-3 border-b border-default px-5 py-6 outline-none transition-colors last:border-b-0 hover:bg-elevated/60 focus-visible:bg-elevated/60 focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring sm:px-6 sm:py-7"
        :class="video.cover ? 'sm:grid-cols-[4.5rem_minmax(0,1fr)_9rem] sm:items-start' : 'sm:grid-cols-[4.5rem_minmax(0,1fr)] sm:items-start'"
    >
        <div class="flex items-baseline gap-1.5 sm:flex-col sm:gap-1 sm:pt-0.5">
            <span class="font-mono text-2xl leading-none font-light tracking-tight text-muted tabular-nums transition-colors group-hover:text-primary sm:text-3xl">
                {{ String(displayEpisode).padStart(2, '0') }}
            </span>
            <span class="font-mono text-xs text-dimmed">
                {{ numbering === 'series' ? 'EP' : '期' }}
            </span>
        </div>

        <div class="min-w-0">
            <h3 class="text-[22px] leading-[1.4] font-bold text-highlighted transition-colors group-hover:text-primary">
                {{ video.title }}
            </h3>
            <p v-if="metaLabel" class="mt-2 truncate text-[13px] leading-6 text-muted" :title="metaLabel">
                {{ metaLabel }}
            </p>
            <p class="mt-2 line-clamp-2 text-base leading-7 text-muted">
                {{ video.description }}
            </p>
            <div v-if="availablePlatforms.length" class="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-[13px] text-muted">
                <span
                    v-for="platform in availablePlatforms"
                    :key="platform.key"
                    class="inline-flex items-center gap-1.5"
                >
                    <component :is="platform.icon" class="size-4" aria-hidden="true" />
                    {{ platform.name }}
                </span>
            </div>
        </div>

        <img
            v-if="video.cover"
            :src="video.cover"
            alt=""
            width="480"
            height="270"
            loading="lazy"
            class="aspect-video w-full rounded-sm border border-default bg-elevated object-cover"
        >
    </SiteLink>
</template>
