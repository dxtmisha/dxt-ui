<script setup lang="ts">
import { DxtTestWiki } from '@dxtmisha/test'
import { D1Result } from './index'
import { ResultWikiStorybook } from './wiki'

// :component-import [!] System label / Системная метка
// :component-import [!] System label / Системная метка

defineOptions({
  name: 'D1ResultAiWiki'
})
</script>

<template>
  <DxtTestWiki
    design="D1"
    :wiki="ResultWikiStorybook"
    :component="D1Result"
  >
    <!-- :component-render [!] System label / Системная метка -->
    <template #render="{ classDemo }">
    <div :class="classDemo.item">
  <D1Result status="success" label="Order confirmed" description="Thank you for your purchase." />
</div>
    </template>
    <!-- :component-render [!] System label / Системная метка -->
  </DxtTestWiki>
</template>

<style lang="scss"></style>
