<script setup lang="ts">
import { DxtTestWiki } from '@dxtmisha/test'
import { D1Widget } from './index'
import { WidgetWikiStorybook } from './wiki'

// :component-import [!] System label / Системная метка
// :component-import [!] System label / Системная метка

defineOptions({
  name: 'D1WidgetAiWiki'
})
</script>

<template>
  <DxtTestWiki
    design="D1"
    :wiki="WidgetWikiStorybook"
    :component="D1Widget"
  >
    <!-- :component-render [!] System label / Системная метка -->
    <template #render="{ classDemo }">
    <div :class="classDemo.item">
  <D1Widget value="sales" :width="2">Sales</D1Widget>
</div>
    </template>
    <!-- :component-render [!] System label / Системная метка -->
  </DxtTestWiki>
</template>

<style lang="scss"></style>
