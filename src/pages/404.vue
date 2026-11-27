<template>
    <main class="my-12 sm:my-20">
        <div class="border-b border-default pb-8">
            <span class="font-mono text-5xl leading-none font-light tracking-tight text-muted tabular-nums sm:text-6xl">
                404
            </span>
            <!-- impeccable-disable-next-line design-system-font-size — 32/40/48 是 DESIGN.md 记录的 Page Title 响应式三档 -->
            <h1 class="mt-6 text-[2rem] leading-[1.2] font-bold tracking-[-0.025em] sm:text-[2.5rem] lg:text-5xl">
                页面不存在
            </h1>
            <p class="mt-4 max-w-2xl text-base leading-8 text-muted">
                这个链接可能已经移动或删除，可以从下面继续逛逛。
            </p>
        </div>

        <nav class="mt-8 flex flex-wrap gap-3" aria-label="继续浏览">
            <UiButton to="/" size="lg" class="min-h-11">
                返回首页
            </UiButton>
            <UiButton to="/videos" size="lg" variant="outline" class="min-h-11">
                浏览视频
            </UiButton>
            <UiButton to="/news" size="lg" variant="outline" class="min-h-11">
                阅读速报
            </UiButton>
            <UiButton to="/works" size="lg" variant="outline" class="min-h-11">
                团队作品
            </UiButton>
        </nav>
    </main>
</template>
