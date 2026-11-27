<script setup lang="ts">
import type { Props } from '@/pages/index.server'
import HomeLatestContent from '@/pages/_home/HomeLatestContent.vue'
import HomeWorksCreators from '@/pages/_home/HomeWorksCreators.vue'
import PodcastHero from '@/pages/_home/PodcastHero.vue'

defineProps<Props>()
</script>

<template>
    <main>
        <PodcastHero
            :video="homeContent.videos[0]"
            :video-total="homeContent.videoTotal"
            :news-total="homeContent.newsTotal"
            :work-total="homeContent.workTotal"
            :series-total="homeContent.seriesTotal"
        />

        <HomeLatestContent
            :videos="homeContent.videos"
            :news="homeContent.news"
            :video-total="homeContent.videoTotal"
            :news-total="homeContent.newsTotal"
        />

        <HomeWorksCreators
            :works="homeContent.works"
            :work-total="homeContent.workTotal"
        />
    </main>
</template>
