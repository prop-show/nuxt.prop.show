import type { Video } from '@/content'
import { defineHandler, defineHead } from 'void'

import { site } from '@/config'
import { pageSize, videos } from '@/content'

import { seriesConfig } from '@/series-config'
import { seoHead } from '@/utils/seo'

export interface Props {
    videoTotal: number
    latestVideo: Video | null
    pending: boolean
    categories: string[]
    categoryCounts: Record<string, number>
    /** 标签及其在当前分类下的命中数，按命中数倒序。 */
    tags: { name: string, count: number }[]
    seriesCount: number
    activeCategory: string
    activeTag: string
    resultCount: number
    filterQuery: { category?: string, tag?: string }
    currentPage: number
    pageSize: number
    paginated: Video[]
}

/** 标签按当前分类下的命中数排序：选之前就能看出会不会落空。 */
function tagCounts(activeCategory: string) {
    const counts = new Map<string, number>()
    for (const video of videos) {
        if (activeCategory && video.category !== activeCategory)
            continue
        for (const tag of video.tags)
            counts.set(tag, (counts.get(tag) ?? 0) + 1)
    }
    return [...counts.entries()]
        .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
        .map(([name, count]) => ({ name, count }))
}

export const loader = defineHandler((c): Props => {
    // Keep these keys serialized: Void infers page props from the first response.
    const activeCategory = c.req.query('category') || ''
    const activeTag = c.req.query('tag') || ''
    const filteredVideos = videos.filter(video => (!activeCategory || video.category === activeCategory)
        && (!activeTag || video.tags.includes(activeTag)))
    const rawPage = c.req.query('page') || '1'
    const requested = /^\d+$/.test(rawPage) && Number.isSafeInteger(Number(rawPage)) ? Number(rawPage) : 1
    const currentPage = Math.min(Math.max(1, requested), Math.max(1, Math.ceil(filteredVideos.length / pageSize)))

    const categoryCounts: Record<string, number> = {}
    for (const video of videos)
        categoryCounts[video.category] = (categoryCounts[video.category] ?? 0) + 1

    return {
        videoTotal: videos.length,
        latestVideo: videos[0] ?? null,
        pending: false,
        categories: Object.keys(categoryCounts),
        categoryCounts,
        tags: tagCounts(activeCategory),
        seriesCount: videos.filter(video => video.series === seriesConfig.yisi.name).length,
        activeCategory,
        activeTag,
        resultCount: filteredVideos.length,
        filterQuery: { ...(activeCategory ? { category: activeCategory } : {}), ...(activeTag ? { tag: activeTag } : {}) },
        currentPage,
        pageSize,
        paginated: filteredVideos.slice((currentPage - 1) * pageSize, currentPage * pageSize),
    }
})

export const head = defineHead<Props>((_c, props) => {
    // Filtered archives have their own canonical; discard unrelated query parameters.
    const query = new URLSearchParams(props.filterQuery)
    if (props.currentPage > 1)
        query.set('page', String(props.currentPage))
    return seoHead({
        title: props.currentPage > 1 ? `视频 · 第 ${props.currentPage} 页` : '视频',
        description: '观看 prop.show 前端开发视频，包含项目实战、技术解析、工具使用等高质量内容。',
        noindex: !!(props.activeCategory || props.activeTag) && props.resultCount === 0,
        canonical: `${site.url}/videos${query.size ? `?${query}` : ''}`,
    })
})
