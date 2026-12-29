<script setup lang="ts">
import { DxtTestWiki } from '@dxtmisha/test'
import { D1WidgetGrid } from './index'
import { WidgetGridWikiStorybook } from './wiki'

// :component-import [!] System label / Системная метка
// :component-import [!] System label / Системная метка

defineOptions({
  name: 'D1WidgetGridAiWiki'
})
</script>

<template>
  <DxtTestWiki
    design="D1"
    :wiki="WidgetGridWikiStorybook"
    :component="D1WidgetGrid"
  >
    <!-- :component-render [!] System label / Системная метка -->
    <template #render="{ classDemo }">
    <div :class="classDemo.item">
  <D1WidgetGrid :list="[{ value: 'one', width: 6 }, { value: 'two', width: 6 }]" cell-height="64">
    <template #item="{ item }">{{ item.value }}</template>
  </D1WidgetGrid>
</div>
    </template>
    <!-- :component-render [!] System label / Системная метка -->
  </DxtTestWiki>
</template>

<style lang="scss"></style>
