<script setup lang="ts">
import { useNavigation, useRouter } from '@void/vue'
import { computed, onBeforeUnmount, ref, watch } from 'vue'
import '@/assets/css/main.css'

const navigation = useNavigation()
const router = useRouter()
const showLoading = ref(false)
let loadingTimer: ReturnType<typeof setTimeout> | undefined
const isLoading = computed(() => navigation.state === 'loading')
const targetPath = computed(() => navigation.location?.pathname ?? router.url.pathname)
const changingPage = computed(() => targetPath.value !== router.url.pathname)

watch(isLoading, (loading) => {
    clearTimeout(loadingTimer)
    showLoading.value = false
    if (loading)
        loadingTimer = setTimeout(() => { showLoading.value = true }, 120)
}, { immediate: true })
onBeforeUnmount(() => clearTimeout(loadingTimer))
</script>

<template>
    <div class="mx-auto min-h-svh w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <a
            href="#main-content"
            class="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-4 focus:z-50 focus:bg-primary focus:px-4 focus:py-2.5 focus:text-sm focus:font-bold focus:text-black focus:ring-2 focus:ring-ring focus:outline-none"
        >
            跳到正文
        </a>
        <TheHeader />
        <p class="sr-only" role="status" aria-live="polite">
            {{ showLoading ? '正在加载页面' : '' }}
        </p>
        <div v-if="showLoading" class="fixed inset-x-0 top-0 z-50 h-0.5 bg-primary shadow-[0_0_12px_rgba(240,219,79,0.6)]" aria-hidden="true" />
        <div id="main-content" :aria-busy="isLoading" class="relative">
            <PageLoadingSkeleton v-if="showLoading && changingPage" :path="targetPath" />
            <Transition name="content-ready">
                <div v-show="!(showLoading && changingPage)">
                    <slot />
                </div>
            </Transition>
        </div>
        <BackToTop />
        <TheFooter />
    </div>
</template>
