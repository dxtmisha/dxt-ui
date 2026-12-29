<script setup lang="ts">
import { DxtTestWiki } from '@dxtmisha/test'
import { D1ChartBarSimple } from './index'
import { ChartBarSimpleWikiStorybook } from './wiki'

// :component-import [!] System label / Системная метка
// :component-import [!] System label / Системная метка

defineOptions({
  name: 'D1ChartBarSimpleAiWiki'
})
</script>

<template>
  <DxtTestWiki
    design="D1"
    :wiki="ChartBarSimpleWikiStorybook"
    :component="D1ChartBarSimple"
  >
    <!-- :component-render [!] System label / Системная метка -->
    <template #render="{ args, classDemo }">
    <div :class="classDemo.item">
  <D1ChartBarSimple v-bind="args" aria-label="Revenue" :data="[{ label: 'Q1', value: 40 }, { label: 'Q2', value: 75 }, { label: 'Q3', value: 55 }]"/>
</div>
    </template>
    <!-- :component-render [!] System label / Системная метка -->
  </DxtTestWiki>
</template>

<style lang="scss"></style>
