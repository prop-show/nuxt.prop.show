# Prop.show Design System v2

## Identity and scope

prop.show is an editorial technology publication made by frontend developers. Real project videos, technical news, learning series and creators are its material. A visitor should quickly find something to watch, read or build.

The logo and brand yellow provide continuity. Layout, imagery, spacing and geometry respond to the content. The previous broadcast/archive styling is not mandatory: do not recreate status panels, decorative episode files or transmission labels by default.

V2 covers the homepage, video/news/work archives and details, series, about, design assets, 404 and shared shell. Series retain course context and the start-learning action; detail pages prioritize real platform, website, repository or source destinations. Unused legacy components are not instructions to restore the old style.

## Sources of truth

- Stack: Void SSR, Vue 3 Composition API, shadcn-vue components in `src/components/ui`, Tailwind CSS 4, Tabler through `~icons/tabler/*` imports.
- `src/assets/css/main.css`: semantic colors, type utilities, interaction timing and theme.
- `src/site-config.ts`: navigation, destinations, brand assets.
- `src/config.ts`: content settings, locale and time zone.
- `PodcastHero.vue`, `HomeLatestContent.vue`, `video/Card.vue`, `TheHeader.vue`, `TheFooter.vue`, detail pages: implemented patterns.

Use actual source when implementation and this reference diverge. Record intentional changes to the system after verifying them.

## Required fundamentals

### Real content and useful hierarchy

- Derive counts, dates, series order, categories and platform availability from content.
- Use one page h1; headings describe their section. Primary actions have real destinations.
- Keep routes, content, query filters, pagination and browser history working through redesigns.
- Never invent publishing status, live activity, testimonials or metrics.
- Prioritize the visitor's task over brand decoration. Every region must contain useful content or an action.

### Color and themes

- Brand fill is `#F0DB4F`, with dark text. Neutral light/dark surfaces support it.
- `text-primary` uses the separate readable foreground token: `#806400` in light mode and brand yellow in dark mode. Do not use the bright fill as small text on white.
- The same rule covers the focus ring: `--ring` is `#806400` on light and brand yellow on dark, and focus uses `focus-visible:ring-ring` (never `ring-primary`). The brand fill against white is 1.4:1, which is invisible as a focus indicator.
- Dark surfaces separate by value, not by shadow: `--border: neutral-700` and `--surface-elevated: neutral-700` against `neutral-900` (1.7:1). `neutral-800` against `neutral-900` is 1.18:1 and reads as nothing.
- Prefer existing semantic utilities (`bg-default`, `bg-elevated`, `text-highlighted`, `text-muted`, `border-default`). Do not build component-local palettes.
- Other colors are permitted for truthful status or actual content imagery; they do not become competing decorative accents.
- Use mode-correct logo assets. Dark overscroll remains dark.
- Normal text contrast at least 4.5:1, large text 3:1. Focus and meaningful controls need visible contrast. Check actual rendered combinations.

### Type and reading

- System sans Chinese/Latin type; bold for titles, regular for prose. `font-black` is optional, not the default for every heading.
- Typical scale: display 36–60px, page title 32–48px, detail title 28–40px, section title 24–30px, item title 18–24px, body 16–18px, metadata 13–14px.
- Use comfortable body line height (roughly 1.7–2). Keep detail reading width around 42–48rem. Wide lists may use the full shared container.
- Mono is optional for code, episode IDs and aligned technical values. Dates and UI labels can use normal sans with tabular numbers.
- No routine 9–10px uppercase labels or tracking-heavy eyebrows. Chinese carries navigation and actions.
- Detail titles wrap naturally. Homepage update titles clamp to two lines; the full text stays in the DOM with a title attribute.
- One date format everywhere: `2026/07/11` from `contentDateText()` in `src/utils/content-date.ts`. Never a second month/day-only variant.
- Numbering has two prefixes and they never mix: global episodes are `第27期`, series episodes are `EP.23`. Counting units follow the collection: videos 期 (global) or 集 (a series), news 条, works 件.

### Responsive behavior and accessibility

- Shared centered max-w-6xl shell with consistent 16/24/32px horizontal padding; no accidental empty columns.
- Small-screen content is ordered by usefulness. Do not stack desktop decoration above the content.
- Visible focus, semantic links/buttons/time/nav, icon control names, keyboard-operable menus and filters.
- Preserve reduced-motion behavior and immediate content visibility.
- Explicit media geometry prevents shift. Missing optional media must not leave a placeholder hole.

## Page responsibilities

### Homepage: introduce through actual content

- A compact one-line masthead introduces the publication with real collection counts. Below it, an asymmetric magazine cover spread pairs the latest episode (with direct platform links) on the left with the Signal Yellow flagship series card (showing its numbered curriculum phases) on the right.
- Break monotony across mediums: an open 3-column hairline-divided episode spread (`最近节目`), an asymmetric left-rail + dispatch list (`前端速报` with yellow `周报` badge), and a 3-column soft-tinted works shelf (`工作室作品`) closed by a compact colophon-style hosts bar (`出品与维护`).

### Archive: browse and choose

- Split magazine header (title left, concise description right, bottom hairline rule).
- Editorial tab rail (`border-b border-default`) for primary category/author/kind filters (`/videos`, `/news`, `/works`) with real tabular counts and a flush `3px` Signal Yellow bottom indicator on the active tab; no heavy boxed filter buttons.
- Global search (`SiteSearch` via `⌘K` / `/` or header button) lazily loads `/api/search.json` and uses the same editorial tab rail and crisp borderless/hairline rows across videos, series, news, and works.
- On `/videos`, tags live in a soft-tinted collapsible tray (`bg-elevated/55`) toggled from the right side of the same rail, using borderless paper chips with solid Signal Yellow active chips and quick `×` clear.
- Each medium keeps its distinct scan pattern: `/videos` uses a left-rail light monospace episode number (`27 / 期`), `/news` uses a left monospace date column + yellow `周报` badge + arrow, and `/works` uses a 2-column soft-tinted studio card grid (`bg-elevated/55`).
- Pagination sits below a single top hairline rule (`border-t border-default`), updates the URL, retains filters, and highlights the active page in solid Signal Yellow with monospace tabular numerals.

### Details: read or watch

- Return link (normal tracking, 44px hit area, visible focus ring), natural title, pill-free or subtle elevated metadata badge (with truthful estimated reading time and one-click `复制链接`), then content or viewing/source actions separated from prose by a crisp `1px` hairline.
- Prose (`Content.vue`) adds a hairline code-block toolbar (language label + accessible `复制` button) and a collapsible `本文目录` strip when an article has 3 or more headings, paired with a thin `2px` top `ReadingProgress` bar on detail pages.
- No oversized number/type panel, archive status sidebar, boilerplate filler sentences or duplicate article label.
- Watch and repository actions stay close to the title. Video detail tags link back to `/videos?tag=...`; `乙巳` series videos show their phase context, progress bar, and collapsible sibling-episode list. News details surface the yellow `周报` badge alongside date and source, and end with balanced prev/next dispatch cards; work details end with a 2-card `更多工作室作品` shelf.
- Bottom navigation uses balanced left/right actions (prev/next cards on videos and news; return + all-items links on works) without double hairlines above the global footer.
- Skeleton geometry across `HomePageSkeleton`, `ArchivePageSkeleton`, `DetailPageSkeleton`, `StaticPageSkeleton`, and page-level `pending` states matches the exact implemented layout.
- Tags render through `TagList` everywhere, so a tag looks the same in a work card and on a video detail.
- Video cards accept an optional `cover` image (`cover:` in the frontmatter, file under `public/`). Without one, no thumbnail space is reserved. Never substitute invented art.

### About, series, and works: show people and evidence

- `/series/yisi` opens with an asymmetric cover spread pairing the start-learning CTA with an interactive 5-phase `课程路线图`, followed by numbered phase strips and compact horizontal ledger rows.
- `/about` uses soft-tinted studio creator cards, an open 3-column numbered channel spread, and an asymmetric left-rail `制作原则` section.
- Real portraits stay in color. Use real product screenshots when available and informative; never substitute invented UI or unrelated stock photos.

## Flexible visual decisions

- Use spacing, typography and neutral fill before adding frames. Dividers are optional separators, not required on every title/container.
- Radius is restrained and consistent; no mandated square corners or giant soft cards. Existing shadcn tokens remain the source.
- Texture, grids, orbits, oversized letters, yellow panels and decorative numbering are not default brand assets. Introduce only with a concrete content purpose.
- Do not require every section to share one composition. Do not add photos/animation merely to satisfy a quota.
- Presentation sections may use 64–96px vertical rhythm; archive controls/results about 24–40px; prose paragraph spacing follows reading flow.
- Feedback transitions around 160–240ms, primarily transform/opacity/color. No content hidden until a reveal fires. Continuous decoration is optional and disabled for reduced motion.

## Implementation workflow

1. Identify page job, real content, primary action, required states and current callers.
2. Reuse an existing suitable component or platform behavior; avoid wrappers/dependencies for one-off styling.
3. Preserve dirty user changes and content/query behavior.
4. Implement the smallest complete change; match skeletons and optional/empty states.
5. Check approximately 390, 768 and 1440px, both themes, long titles, keyboard and reduced motion for touched interactions.
6. Verify the changed result in the browser: measure alignment, focus-ring colour and text truncation instead of trusting the diff.
7. Run focused ESLint, typecheck and relevant build/test checks. Report actual evidence and limitations.
8. Compare screenshots against the task. Update this reference only for deliberate, verified system changes.

## Review checklist

- First screen says what the page is and presents useful content or an action.
- Primary content arrives promptly on a phone; no decorative block pushes it down.
- Titles, metadata and actions have clear relative importance.
- Every keyboard tab shows a focus ring you can actually see in both themes.
- Homepage paired updates align; lists and details remain readable with long text.
- Neutral surfaces, brand fill and readable accent text work in both themes; borders and raised panels stay visible in dark mode.
- Borders, imagery and motion each have a purpose; no invented status or filler.
- All navigation, sources, filters, pagination and keyboard behavior continue to work.
- No horizontal overflow, unnecessary layout movement or missing-content holes.
