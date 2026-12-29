<script setup lang="ts">
import { DxtTestWiki } from '@dxtmisha/test'
import { D1SelectionCard } from './index'
import { SelectionCardWikiStorybook } from './wiki'

// :component-import [!] System label / Системная метка
// :component-import [!] System label / Системная метка

defineOptions({
  name: 'D1SelectionCardAiWiki'
})
</script>

<template>
  <DxtTestWiki
    design="D1"
    :wiki="SelectionCardWikiStorybook"
    :component="D1SelectionCard"
  >
    <!-- :component-render [!] System label / Системная метка -->
    <template #render="{ classDemo }">
    <div :class="classDemo.item">
  <D1SelectionCard label="Courier delivery" meta="$4.90" description="Tomorrow 10:00–14:00" />
</div>
    </template>
    <!-- :component-render [!] System label / Системная метка -->
  </DxtTestWiki>
</template>

<style lang="scss"></style>
