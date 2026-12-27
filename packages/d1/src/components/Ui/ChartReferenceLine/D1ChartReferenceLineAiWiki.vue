<script setup lang="ts">
import { DxtTestWiki } from '@dxtmisha/test'
import { D1ChartReferenceLine } from './index'
import { ChartReferenceLineWikiStorybook } from './wiki'

// :component-import [!] System label / Системная метка
// :component-import [!] System label / Системная метка

defineOptions({
  name: 'D1ChartReferenceLineAiWiki'
})
</script>

<template>
  <DxtTestWiki
    design="D1"
    :wiki="ChartReferenceLineWikiStorybook"
    :component="D1ChartReferenceLine"
  >
    <!-- :component-render [!] System label / Системная метка -->
    <template #render="{ args, classDemo }">
    <div :class="classDemo.item" style="position: relative; width: 240px; height: 120px;">
  <D1ChartReferenceLine v-bind="args" :min-y="0" :max-y="100" :data="[{ x: 0, y: 60, label: 'Goal' }]"/>
</div>
    </template>
    <!-- :component-render [!] System label / Системная метка -->
  </DxtTestWiki>
</template>

<style lang="scss"></style>
