<script setup lang="ts">
import { DxtTestWiki } from '@dxtmisha/test'
import { D1ChartAxis } from './index'
import { ChartAxisWikiStorybook } from './wiki'

// :component-import [!] System label / Системная метка
// :component-import [!] System label / Системная метка

defineOptions({
  name: 'D1ChartAxisAiWiki'
})
</script>

<template>
  <DxtTestWiki
    design="D1"
    :wiki="ChartAxisWikiStorybook"
    :component="D1ChartAxis"
  >
    <!-- :component-render [!] System label / Системная метка -->
    <template #render="{ args, classDemo }">
    <div :class="classDemo.item" style="position: relative; width: 240px; padding: 16px;">
  <D1ChartAxis v-bind="args" axis="x" :min-x="0" :max-x="100" :tick-count-x="4" style="width: 100%;"/>
</div>
    </template>
    <!-- :component-render [!] System label / Системная метка -->
  </DxtTestWiki>
</template>

<style lang="scss"></style>
