const STORAGE_KEY = 'prop:yisi-progress'

export interface SeriesProgress {
    visited: string[]
    lastPath?: string
    lastEpisode?: number
    lastTitle?: string
}

export function readSeriesProgress(): SeriesProgress {
    if (typeof window === 'undefined')
        return { visited: [] }
    try {
        const raw = window.localStorage.getItem(STORAGE_KEY)
        if (!raw)
            return { visited: [] }
        const parsed = JSON.parse(raw) as Partial<SeriesProgress>
        const visited = Array.isArray(parsed.visited)
            ? parsed.visited.filter((item): item is string => typeof item === 'string')
            : []
        return {
            visited,
            lastPath: typeof parsed.lastPath === 'string' ? parsed.lastPath : undefined,
            lastEpisode: typeof parsed.lastEpisode === 'number' ? parsed.lastEpisode : undefined,
            lastTitle: typeof parsed.lastTitle === 'string' ? parsed.lastTitle : undefined,
        }
    }
    catch {
        return { visited: [] }
    }
}

export function recordSeriesVisit(path: string, episode: number, title: string): SeriesProgress {
    const current = readSeriesProgress()
    const visited = current.visited.includes(path) ? current.visited : [...current.visited, path]
    const next: SeriesProgress = {
        visited,
        lastPath: path,
        lastEpisode: episode,
        lastTitle: title,
    }
    if (typeof window !== 'undefined') {
        try {
            window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
        }
        catch {
            // 隐私模式或存储受限时静默降级
        }
    }
    return next
}
