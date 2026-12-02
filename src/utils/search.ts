export type SearchKind = 'video' | 'news' | 'work' | 'series'

export interface SearchItem {
    kind: SearchKind
    path: string
    title: string
    description: string
    badge?: string
    meta?: string
    tags?: string[]
    keywords?: string
}

export interface SearchFilterOption {
    value: 'all' | 'video' | 'news' | 'work'
    label: string
}

export const searchFilters: readonly SearchFilterOption[] = [
    { value: 'all', label: '全部' },
    { value: 'video', label: '视频' },
    { value: 'news', label: '速报' },
    { value: 'work', label: '作品' },
]

export const searchKindLabel: Record<SearchKind, string> = {
    video: '视频',
    news: '速报',
    work: '作品',
    series: '专题',
}

function normalize(value: string) {
    return value.toLowerCase().trim()
}

function scoreItem(item: SearchItem, tokens: string[]): number {
    const title = normalize(item.title)
    const description = normalize(item.description)
    const badge = normalize(item.badge ?? '')
    const meta = normalize(item.meta ?? '')
    const tags = (item.tags ?? []).map(normalize)
    const keywords = normalize(item.keywords ?? '')

    let score = 0
    for (const token of tokens) {
        let tokenScore = 0
        if (title === token)
            tokenScore = 100
        else if (title.startsWith(token))
            tokenScore = 60
        else if (title.includes(token))
            tokenScore = 40
        else if (badge.includes(token))
            tokenScore = 35
        else if (tags.includes(token))
            tokenScore = 34
        else if (tags.some(tag => tag.includes(token)))
            tokenScore = 24
        else if (meta.includes(token))
            tokenScore = 18
        else if (keywords.includes(token))
            tokenScore = 14
        else if (description.includes(token))
            tokenScore = 10

        if (!tokenScore)
            return 0
        score += tokenScore
    }
    return score
}

export function searchItems(
    items: readonly SearchItem[],
    query: string,
    filter: SearchFilterOption['value'] = 'all',
): SearchItem[] {
    const tokens = normalize(query).split(/\s+/).filter(Boolean)
    const scoped = filter === 'all'
        ? items
        : items.filter(item => item.kind === filter || (filter === 'video' && item.kind === 'series'))

    if (!tokens.length)
        return [...scoped]

    return scoped
        .map((item, index) => ({ item, index, score: scoreItem(item, tokens) }))
        .filter(entry => entry.score > 0)
        .sort((a, b) => b.score - a.score || a.index - b.index)
        .map(entry => entry.item)
}
