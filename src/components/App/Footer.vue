<script setup lang="ts">
import type { NavigationMenuItem } from '@nuxt/ui'

const items: NavigationMenuItem[] = [
    {
        label: 'GitHub',
        to: 'https://github.com/YuiNijika/GTAV-CNDub-Setup-Rust',
        target: '_blank'
    },
    {
        label: 'QQ交流群',
        to: 'https://qm.qq.com/q/dWxAfYasCc',
        target: '_blank'
    },
    {
        label: '哔哩哔哩',
        to: 'https://space.bilibili.com/37706580',
        target: '_blank'
    }
]
</script>

<template>
    <USeparator />
    <UFooter>
        <template #left>
            <p class="text-muted text-sm">Copyright © {{ new Date().getFullYear() }}</p>
        </template>

        <UNavigationMenu :items="items" variant="link" />

        <template #right>
            <UButton icon="heroicons:user-group-solid" color="neutral" variant="ghost" to="https://qm.qq.com/q/dWxAfYasCc"
                target="_blank" aria-label="QQ群" />
        </template>
    </UFooter>
</template>
