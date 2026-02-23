<script setup lang="ts">
import { useWindowControl } from '~/composables/useApp'
const { minimizeWindow, closeWindow } = useWindowControl()
</script>

<template>
  <UApp>
    <AppHeader />
    <UMain>
      <UContainer>
        <AppMain />
      </UContainer>
    </UMain>
    <AppFooter />
  </UApp>
</template>