const CJK_RE = /[\u3400-\u9FFF\uF900-\uFAFF]/g
const WORD_RE = /[A-Z0-9]+(?:['’-][A-Z0-9]+)*/gi

/**
 * 依据渲染后的正文文本估算阅读分钟数：中文约 300 字/分钟，英文与代码标识约 200 词/分钟。
 * 正文为空时返回 0，调用方据此隐藏阅读时长，绝不虚构数据。
 */
export function estimateReadingMinutes(html?: string): number {
    if (!html)
        return 0

    const text = html
        .replace(/<[^>]+>/g, ' ')
        .replace(/&[a-z#0-9]+;/gi, ' ')
        .trim()

    if (!text)
        return 0

    const cjkCount = text.match(CJK_RE)?.length ?? 0
    const latinText = text.replace(CJK_RE, ' ')
    const wordCount = latinText.match(WORD_RE)?.length ?? 0
    const total = cjkCount / 300 + wordCount / 200

    return total > 0 ? Math.max(1, Math.round(total)) : 0
}
