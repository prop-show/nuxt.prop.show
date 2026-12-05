import { defineHandler } from 'void'
import { html } from 'void/html'
import { OgImageResponse } from 'void/image'
import { ogImage, site } from '@/config'
import { getCreator, news, videos, works } from '@/content'
import { seriesConfig } from '@/series-config'
import { videoLabel } from '@/utils/video'
import logo from '../../../public/prop-light-transparent.svg?raw'

const logoUrl = `data:image/svg+xml,${encodeURIComponent(logo)}`
const pages = [
    { path: '/', title: '前端实践，持续记录。', label: '视频与技术速报' },
    { path: '/videos', title: '视频', label: '前端实践与项目演示' },
    { path: '/news', title: '前端速报', label: '框架、工具与开源动态' },
    { path: '/works', title: '团队作品', label: '项目、工具与开源实践' },
    { path: '/about', title: '关于 prop.show', label: '认识创作团队' },
    { path: '/design-assets', title: '设计资产', label: '标志、品牌色与使用规则' },
    ...Object.values(seriesConfig).map(({ path, title }) => ({ path, title, label: '项目实战系列' })),
    ...videos.map(video => ({ path: video.path, title: videoLabel(video), label: `视频 · ${video.category}` })),
    ...news.map(({ path, title }) => ({ path, title, label: '前端速报' })),
    ...works.map(({ path, title, author }) => ({ path, title, label: '团队作品', authorName: getCreator(author)?.name })),
]
const cards = new Map(pages.map(page => [
    `${ogImage.directory}${page.path === '/' ? '/index' : page.path}.${ogImage.format}`,
    page,
]))

export const GET = defineHandler((c) => {
    const card = cards.get(c.req.path)
    if (!card)
        return c.notFound()

    const titleSize = card.title.length > 60 ? 46 : card.title.length > 42 ? 54 : card.title.length > 26 ? 62 : 76
    const byline = 'authorName' in card ? `作者 · ${card.authorName || '未知作者'}` : '开发者共创 · 记录真实经验'

    return new OgImageResponse(html`
        <article style="box-sizing: border-box; width: 100%; height: 100%; padding: 56px; display: flex; flex-direction: column; justify-content: space-between; background: #fff; color: #171717; font-family: 'Noto Sans CJK SC', 'PingFang SC', 'Microsoft YaHei', sans-serif; font-weight: 700">
            <header style="display: flex; justify-content: space-between; align-items: center">
                <div style="display: flex; align-items: center; gap: 18px; font-size: 30px">
                    <img src="${logoUrl}" width="52" height="52" alt="">
                    ${site.name}
                </div>
                <span style="font-size: 22px; color: #525252">${card.label}</span>
            </header>
            <div>
                <div style="width: 64px; height: 10px; background: #f0db4f"></div>
                <h1 style="margin: 24px 0 0; font-size: ${titleSize}px; line-height: 1.3; white-space: pre-wrap; overflow-wrap: anywhere">${card.title}</h1>
            </div>
            <footer style="display: flex; justify-content: space-between; font-size: 22px">
                <span style="color: #525252">${byline}</span>
                <span>${site.name}</span>
            </footer>
        </article>
    `, {
        width: ogImage.width,
        height: ogImage.height,
        lang: site.locale,
    })
})
