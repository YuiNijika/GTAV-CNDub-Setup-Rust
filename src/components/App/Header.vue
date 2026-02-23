<script setup lang="ts">
import { useWindowControl } from '~/composables/useApp'
const { minimizeWindow, closeWindow } = useWindowControl()
</script>

<template>
    <UHeader>
        <template #title>
            <AppLogo class="w-7 h-7" />
            GTA5中配
        </template>
        <template #right>
            <div class="flex items-center gap-2 no-drag">

                <UColorModeButton />

                <USeparator orientation="vertical" class="h-4" />

                <UTooltip text="最小化">
                    <UButton color="neutral" variant="ghost" @click="minimizeWindow" icon="i-heroicons-minus"
                        aria-label="最小化" />
                </UTooltip>

                <UTooltip text="关闭">
                    <UButton color="neutral" variant="ghost" @click="closeWindow" icon="i-heroicons-x-mark"
                        aria-label="关闭" />
                </UTooltip>
            </div>
        </template>
    </UHeader>
</template>