import type { SearchItem } from '@/utils/search'
import { describe, expect, it } from 'vitest'
import { estimateReadingMinutes } from '@/utils/reading-time'
import { searchItems } from '@/utils/search'

const sampleItems: SearchItem[] = [
    {
        kind: 'series',
        path: '/series/yisi',
        title: '乙巳：从零构建完整产品',
        description: '按顺序学习 NestJS API、Vue 前端与 Redis 缓存。',
        badge: '24 集专题',
        tags: ['NestJS', 'Vue'],
    },
    {
        kind: 'video',
        path: '/videos/npm-supply-chain-simple-defense',
        title: '供应链攻击简易防护',
        description: '通过 pnpm minimumReleaseAge 防护恶意依赖。',
        badge: '第27期',
        meta: '编程技巧',
        tags: ['npm', '供应链攻击'],
        keywords: '第27期 npm-supply-chain-simple-defense',
    },
    {
        kind: 'news',
        path: '/news/weekly-2026-10-30',
        title: 'JS 周报：Brotli 解码器越界写漏洞影响全部活跃 Node 版本',
        description: '修复已随 Node 安全版本发布。',
        badge: '周报',
        meta: '2026/10/30',
    },
    {
        kind: 'work',
        path: '/works/kompress',
        title: 'Kompress',
        description: '本地优先的在线图片压缩工具。',
        badge: '工具',
        meta: 'Wei · 工具',
        tags: ['图片压缩', 'WebAssembly'],
    },
]

describe('searchItems', () => {
    it('ranks title matches ahead of tag and description matches', () => {
        const results = searchItems(sampleItems, '供应链')
        expect(results.map(item => item.path)).toEqual(['/videos/npm-supply-chain-simple-defense'])
    })

    it('matches across multiple space-separated tokens, episode numbers and tags', () => {
        expect(searchItems(sampleItems, '第27期 pnpm')).toHaveLength(1)
        expect(searchItems(sampleItems, '周报 brotli').map(item => item.path)).toEqual(['/news/weekly-2026-10-30'])
        expect(searchItems(sampleItems, 'webassembly').map(item => item.path)).toEqual(['/works/kompress'])
    })

    it('filters by content kind and includes series under video filter', () => {
        expect(searchItems(sampleItems, '', 'news').map(item => item.kind)).toEqual(['news'])
        expect(searchItems(sampleItems, '', 'video').map(item => item.kind)).toEqual(['series', 'video'])
        expect(searchItems(sampleItems, '图片', 'work')).toHaveLength(1)
        expect(searchItems(sampleItems, '图片', 'news')).toHaveLength(0)
    })
})

describe('estimateReadingMinutes', () => {
    it('returns 0 for empty or tag-only html and rounds short content to at least 1 minute', () => {
        expect(estimateReadingMinutes('')).toBe(0)
        expect(estimateReadingMinutes('   <p></p>  ')).toBe(0)
        expect(estimateReadingMinutes('<p>一段简短说明。</p>')).toBe(1)
    })

    it('scales with Chinese characters and Latin words', () => {
        const longChinese = `<p>${'前端工程化实践'.repeat(150)}</p>`
        expect(estimateReadingMinutes(longChinese)).toBe(4)
        const longEnglish = `<p>${'typescript compiler performance '.repeat(150)}</p>`
        expect(estimateReadingMinutes(longEnglish)).toBe(2)
    })
})
