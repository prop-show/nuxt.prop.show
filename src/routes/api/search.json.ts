import type { SearchItem } from '@/utils/search'
import { defineHandler } from 'void'
import { xmlCacheControl } from '@/config'
import { getCreator, news, videos, works } from '@/content'
import { seriesConfig } from '@/series-config'
import { contentDateText } from '@/utils/content-date'
import { videoEpisode, videoNumberLabel } from '@/utils/video'

const yisi = seriesConfig.yisi
const yisiCount = videos.filter(video => video.series === yisi.name).length

const items: SearchItem[] = [
    {
        kind: 'series',
        path: yisi.path,
        title: yisi.title,
        description: yisi.description,
        badge: `${yisiCount} 集专题`,
        meta: yisi.phases.map(phase => phase.title).join(' · '),
        tags: ['NestJS', 'Vue', 'Monorepo', '全栈实战'],
        keywords: `${yisi.name} 系列 课程 目录`,
    },
    ...videos.map((video): SearchItem => ({
        kind: 'video',
        path: video.path,
        title: video.title,
        description: video.description,
        badge: videoNumberLabel(video),
        meta: video.series
            ? `${video.category} · ${video.series} EP.${String(videoEpisode(video)).padStart(2, '0')}`
            : video.category,
        tags: video.tags,
        keywords: `第${video.order}期 第${String(video.order).padStart(2, '0')}期 ${video.series ?? ''} ${video.slug}`,
    })),
    ...news.map((item): SearchItem => ({
        kind: 'news',
        path: item.path,
        title: item.title,
        description: item.description,
        badge: item.kind ?? '速报',
        meta: contentDateText(item.date),
        keywords: `${item.kind ?? '快讯'} ${item.slug}`,
    })),
    ...works.map((work): SearchItem => {
        const creator = getCreator(work.author)
        return {
            kind: 'work',
            path: work.path,
            title: work.title,
            description: work.description,
            badge: work.type,
            meta: creator ? `${creator.name} · ${work.type}` : work.type,
            tags: work.tags,
            keywords: `${work.author} ${work.slug}`,
        }
    }),
]

const payload = JSON.stringify({ items })

export const GET = defineHandler((c) => {
    c.header('Content-Type', 'application/json; charset=utf-8')
    c.header('Cache-Control', xmlCacheControl)
    return c.body(payload)
})
