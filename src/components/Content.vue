<script lang="ts" setup>
import IconChevronDown from '~icons/tabler/chevron-down'
import IconList from '~icons/tabler/list'

interface TocHeading {
    id: string
    text: string
    level: 2 | 3
}

const props = withDefaults(defineProps<{
    value: { html: string }
    /** 是否在标题数达到 3 个及以上时显示本文目录。 */
    toc?: boolean
}>(), {
    toc: true,
})

const proseRef = ref<HTMLElement | null>(null)
const headings = ref<TocHeading[]>([])
const tocOpen = ref(true)
const copyAnnouncement = ref('')
let copyTimer: ReturnType<typeof setTimeout> | undefined

const LANG_LABELS: Record<string, string> = {
    ts: 'TypeScript',
    typescript: 'TypeScript',
    tsx: 'TSX',
    js: 'JavaScript',
    javascript: 'JavaScript',
    jsx: 'JSX',
    vue: 'Vue',
    html: 'HTML',
    css: 'CSS',
    json: 'JSON',
    yaml: 'YAML',
    yml: 'YAML',
    ini: 'INI',
    bash: 'Bash',
    sh: 'Shell',
    shell: 'Shell',
    zsh: 'Zsh',
    sql: 'SQL',
    md: 'Markdown',
    markdown: 'Markdown',
    dockerfile: 'Dockerfile',
    toml: 'TOML',
    text: 'Text',
    txt: 'Text',
}

function formatLanguage(codeEl: HTMLElement | null): string {
    const match = codeEl?.className.match(/\blanguage-([\w-]+)\b/)
    if (!match)
        return 'Code'
    const raw = match[1]!.toLowerCase()
    return LANG_LABELS[raw] ?? raw.toUpperCase()
}

function enhanceContent() {
    const root = proseRef.value
    if (!root)
        return

    const foundHeadings: TocHeading[] = []
    const headingEls = root.querySelectorAll<HTMLHeadingElement>('h2, h3')
    headingEls.forEach((heading, index) => {
        const text = heading.textContent?.trim()
        if (!text)
            return
        if (!heading.id)
            heading.id = `section-${index + 1}`
        heading.classList.add('scroll-mt-24')
        foundHeadings.push({
            id: heading.id,
            text,
            level: heading.tagName === 'H3' ? 3 : 2,
        })
    })
    headings.value = foundHeadings

    const preElements = root.querySelectorAll<HTMLPreElement>('pre.shiki')
    preElements.forEach((pre) => {
        if (pre.parentElement?.classList.contains('code-block-shell'))
            return

        const codeEl = pre.querySelector<HTMLElement>('code')
        const language = formatLanguage(codeEl)

        const wrapper = document.createElement('div')
        wrapper.className = 'code-block-shell not-prose my-6'

        const bar = document.createElement('div')
        bar.className = 'code-block-bar'

        const label = document.createElement('span')
        label.className = 'code-block-lang'
        label.textContent = language

        const button = document.createElement('button')
        button.type = 'button'
        button.className = 'code-copy-btn'
        button.textContent = '复制'
        button.setAttribute('aria-label', `复制 ${language} 代码`)

        let resetTimer: ReturnType<typeof setTimeout> | undefined
        button.addEventListener('click', async () => {
            const text = codeEl?.textContent ?? pre.textContent ?? ''
            try {
                await navigator.clipboard.writeText(text)
                button.textContent = '已复制'
                button.dataset.copied = 'true'
                copyAnnouncement.value = `已复制 ${language} 代码`
            }
            catch {
                button.textContent = '复制失败'
                copyAnnouncement.value = '无法自动复制代码，请手动选中复制'
            }

            clearTimeout(resetTimer)
            resetTimer = setTimeout(() => {
                button.textContent = '复制'
                delete button.dataset.copied
            }, 2000)

            clearTimeout(copyTimer)
            copyTimer = setTimeout(() => {
                copyAnnouncement.value = ''
            }, 2200)
        })

        bar.append(label, button)
        pre.parentNode?.insertBefore(wrapper, pre)
        wrapper.append(bar, pre)
    })
}

function jumpToHeading(id: string) {
    const target = document.getElementById(id)
    if (!target)
        return
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    target.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' })
    history.replaceState(null, '', `#${id}`)
}

onMounted(() => {
    enhanceContent()
})

watch(() => props.value.html, async () => {
    await nextTick()
    enhanceContent()
})

onBeforeUnmount(() => {
    clearTimeout(copyTimer)
})
</script>

<template>
    <div>
        <nav
            v-if="toc && headings.length >= 3"
            aria-label="本文目录"
            class="mb-8 border-l-2 border-primary bg-elevated/45 px-5 py-4"
        >
            <button
                type="button"
                :aria-expanded="tocOpen"
                class="flex w-full items-center justify-between gap-3 text-left text-sm font-semibold text-highlighted outline-none focus-visible:ring-2 focus-visible:ring-ring"
                @click="tocOpen = !tocOpen"
            >
                <span class="inline-flex items-center gap-2">
                    <IconList aria-hidden="true" class="size-4 text-muted" />
                    本文目录
                    <span class="font-mono text-xs font-normal text-muted tabular-nums">{{ headings.length }} 节</span>
                </span>
                <IconChevronDown
                    aria-hidden="true"
                    class="size-4 text-muted transition-transform"
                    :class="tocOpen ? 'rotate-180' : ''"
                />
            </button>

            <ol v-if="tocOpen" class="mt-3 grid gap-x-6 gap-y-1.5 border-t border-default pt-3 text-sm sm:grid-cols-2">
                <li
                    v-for="(heading, index) in headings"
                    :key="heading.id"
                    :class="heading.level === 3 ? 'pl-2' : ''"
                >
                    <a
                        :href="`#${heading.id}`"
                        class="group inline-flex min-h-8 items-baseline gap-2 text-muted outline-none transition-colors hover:text-highlighted focus-visible:ring-2 focus-visible:ring-ring"
                        @click.prevent="jumpToHeading(heading.id)"
                    >
                        <span class="font-mono text-xs text-dimmed tabular-nums">{{ String(index + 1).padStart(2, '0') }}</span>
                        <span class="line-clamp-1 group-hover:text-primary">{{ heading.text }}</span>
                    </a>
                </li>
            </ol>
        </nav>

        <div class="prose prose-neutral max-w-none text-base leading-8 sm:text-lg sm:leading-9 dark:prose-invert prose-headings:font-bold prose-h1:text-2xl prose-h2:text-2xl prose-h3:text-xl prose-h4:text-lg prose-a:text-primary prose-a:underline-offset-4 prose-a:decoration-current/40 hover:prose-a:decoration-current prose-pre:rounded-none prose-code:before:content-none prose-code:after:content-none">
            <div ref="proseRef" v-html="value.html" />
        </div>

        <p class="sr-only" role="status" aria-live="polite">
            {{ copyAnnouncement }}
        </p>
    </div>
</template>
