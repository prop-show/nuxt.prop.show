import type { News } from '@/content'
import { defineHandler, defineHead } from 'void'

import { site } from '@/config'

import { news, pageSize } from '@/content'
import { seoHead } from '@/utils/seo'

export interface Props {
    newsPage: { news: News[], total: number, latest: News | null, requested: number, page: number }
    pending: boolean
    currentPage: number
    pageOffset: number
    paginationPageSize: number
    totalAll: number
    weeklyCount: number
    dispatchCount: number
    activeKind: string
    filterQuery: { kind?: string }
}

const VALID_KINDS = new Set(['周报', '快讯'])

export const loader = defineHandler((c): Props => {
    const rawKind = c.req.query('kind') || ''
    const activeKind = VALID_KINDS.has(rawKind) ? rawKind : ''
    const filtered = activeKind === '周报'
        ? news.filter(item => item.kind === '周报')
        : activeKind === '快讯'
            ? news.filter(item => !item.kind)
            : news

    const rawPage = c.req.query('page') || '1'
    const requested = /^\d+$/.test(rawPage) && Number.isSafeInteger(Number(rawPage)) ? Number(rawPage) : 1
    const page = Math.min(Math.max(1, requested), Math.max(1, Math.ceil(filtered.length / pageSize)))
    const pageOffset = (page - 1) * pageSize
    const weeklyCount = news.filter(item => item.kind === '周报').length

    return {
        newsPage: { news: filtered.slice(pageOffset, pageOffset + pageSize), total: filtered.length, latest: filtered[0] ?? null, requested, page },
        pending: false,
        currentPage: page,
        pageOffset,
        paginationPageSize: pageSize,
        totalAll: news.length,
        weeklyCount,
        dispatchCount: news.length - weeklyCount,
        activeKind,
        filterQuery: activeKind ? { kind: activeKind } : {},
    }
})

export const head = defineHead<Props>((_c, props) => {
    const query = new URLSearchParams(props.filterQuery)
    if (props.currentPage > 1)
        query.set('page', String(props.currentPage))
    const kindPrefix = props.activeKind === '周报' ? 'JS 周报' : props.activeKind === '快讯' ? '技术快讯' : '速报'
    return seoHead({
        title: props.currentPage > 1 ? `${kindPrefix} · 第 ${props.currentPage} 页` : kindPrefix,
        description: '第一时间获得前端库和工具的最新动态和更新消息。',
        noindex: !!props.activeKind && props.newsPage.total === 0,
        canonical: `${site.url}/news${query.size ? `?${query}` : ''}`,
    })
})
