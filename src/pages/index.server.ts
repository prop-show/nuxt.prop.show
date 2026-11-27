import type { News, Video, Work } from '@/content'
import { defineHandler, defineHead } from 'void'

import { contentConfig, site } from '@/config'

import { creators, news, videos, works } from '@/content'
import { seriesConfig } from '@/series-config'
import { seoHead } from '@/utils/seo'

export interface Props {
    homeContent: {
        videoTotal: number
        newsTotal: number
        workTotal: number
        seriesTotal: number
        creatorTotal: number
        videos: Video[]
        news: News[]
        works: Work[]
    }
}

export const loader = defineHandler((): Props => ({
    homeContent: {
        videoTotal: videos.length,
        newsTotal: news.length,
        workTotal: works.length,
        seriesTotal: videos.filter(video => video.series === seriesConfig.yisi.name).length,
        creatorTotal: creators.length,
        videos: videos.slice(0, contentConfig.homeVideos),
        news: news.slice(0, contentConfig.homeNews),
        works: works.slice(0, 3),
    },
}))

export const head = defineHead<Props>(() => seoHead({
    title: '前端开发播客与教程',
    description: 'prop.show 是专注于前端开发的播客与教程平台，提供 React、Vue、Node.js、TypeScript 等技术内容。包括视频教程、音频播客、新库推荐和框架解析。',
    canonical: `${site.url}/`,
}))
