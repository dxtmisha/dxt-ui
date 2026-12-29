<script setup lang="ts">
import { DxtTestWiki } from '@dxtmisha/test'
import { D1ChartGaugeSimple } from './index'
import { ChartGaugeSimpleWikiStorybook } from './wiki'

// :component-import [!] System label / Системная метка
// :component-import [!] System label / Системная метка

defineOptions({
  name: 'D1ChartGaugeSimpleAiWiki'
})
</script>

<template>
  <DxtTestWiki
    design="D1"
    :wiki="ChartGaugeSimpleWikiStorybook"
    :component="D1ChartGaugeSimple"
  >
    <!-- :component-render [!] System label / Системная метка -->
    <template #render="{ args, classDemo }">
    <div :class="classDemo.item">
  <D1ChartGaugeSimple v-bind="args" :value="76" :target="85" label="CPU Load" unit="%"/>
</div>
    </template>
    <!-- :component-render [!] System label / Системная метка -->
  </DxtTestWiki>
</template>

<style lang="scss"></style>
