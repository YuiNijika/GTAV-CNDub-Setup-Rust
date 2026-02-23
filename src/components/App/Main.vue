<script setup lang="ts">
import { ref } from 'vue'
import type { ButtonProps } from '@nuxt/ui'

const HeroLinks = ref<ButtonProps[]>([
    {
        label: '添加游戏',
        to: '/docs/getting-started',
        icon: 'material-symbols:create-new-folder-outline'
    },
    {
        label: '使用教程',
        to: 'https://space.bilibili.com/435502585',
        target: '_blank',
        color: 'neutral',
        variant: 'subtle',
        trailingIcon: 'i-lucide-arrow-right'
    }
])
</script>

<template>
    <UPageHero 
        title="GTAV Chinese Dubbing"
        description="开始安装 GTAV 中文配音 Mod, 请先添加游戏后选择安装部分."
        :links="HeroLinks" 
    />
</template>
