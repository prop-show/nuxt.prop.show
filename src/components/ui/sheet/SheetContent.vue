<script setup lang="ts">
import type { DialogContentEmits, DialogContentProps } from "reka-ui"
import type { HTMLAttributes } from "vue"
import { IconX } from '@tabler/icons-vue'
import { reactiveOmit } from "@vueuse/core"
import { cn } from "cn"
import {
  DialogClose,
  DialogContent,
  DialogPortal,
  useForwardPropsEmits,
} from "reka-ui"
import SheetOverlay from "./SheetOverlay.vue"

interface SheetContentProps extends DialogContentProps {
  class?: HTMLAttributes["class"]
  side?: "top" | "right" | "bottom" | "left"
}

defineOptions({
  inheritAttrs: false,
})

const props = withDefaults(defineProps<SheetContentProps>(), {
  side: "right",
})
const emits = defineEmits<DialogContentEmits>()

const delegatedProps = reactiveOmit(props, "class", "side")

const forwarded = useForwardPropsEmits(delegatedProps, emits)
</script>

<template>
  <DialogPortal>
    <SheetOverlay />
    <DialogContent
      data-slot="sheet-content"
      :data-side="side"
      :class="cn(
        'bg-default fixed z-50 flex flex-col gap-0 max-h-dvh overflow-y-auto',
        side === 'right'
          && 'inset-y-0 right-0 h-full w-3/4 border-l sm:max-w-sm',
        side === 'left'
          && 'inset-y-0 left-0 h-full w-3/4 border-r sm:max-w-sm',
        side === 'top'
          && 'inset-x-0 top-0 h-auto border-b',
        side === 'bottom'
          && 'inset-x-0 bottom-0 h-auto border-t',
        props.class)"
      v-bind="{ ...$attrs, ...forwarded }"
    >
      <slot />

      <DialogClose
        class="focus-visible:ring-ring absolute top-3.5 right-4 inline-flex size-11 items-center justify-center text-muted outline-none transition-colors hover:bg-elevated hover:text-highlighted focus-visible:ring-2 disabled:pointer-events-none sm:right-6"
      >
        <IconX class="size-5" aria-hidden="true" />
        <span class="sr-only">关闭导航菜单</span>
      </DialogClose>
    </DialogContent>
  </DialogPortal>
</template>
