<script lang="ts" setup>
defineProps<{
    value: { html: string }
}>()
</script>

<template>
    <div class="prose prose-neutral text-base leading-8 sm:text-lg sm:leading-9 max-w-none dark:prose-invert prose-headings:font-bold prose-h1:text-2xl prose-h2:text-2xl prose-h3:text-xl prose-h4:text-lg prose-a:text-primary prose-a:underline-offset-4 prose-a:decoration-current/40 hover:prose-a:decoration-current prose-pre:rounded-none prose-code:before:content-none prose-code:after:content-none">
        <div v-html="value.html" />
    </div>
</template>
