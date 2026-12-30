<script setup lang="ts">
import { DxtTestWiki } from '@dxtmisha/test'
import { D1FormattedPercent } from './index'
import { FormattedPercentWikiStorybook } from './wiki'

// :component-import [!] System label / Системная метка
// :component-import [!] System label / Системная метка

defineOptions({
  name: 'D1FormattedPercentAiWiki'
})
</script>

<template>
  <DxtTestWiki
    design="D1"
    :wiki="FormattedPercentWikiStorybook"
    :component="D1FormattedPercent"
  >
    <!-- :component-render [!] System label / Системная метка -->
    <template #render="{ args, classDemo }">
    <div :class="classDemo.item">
  <D1FormattedPercent :value="25" language="en-US" v-bind="args"/>
</div>
    </template>
    <!-- :component-render [!] System label / Системная метка -->
  </DxtTestWiki>
</template>

<style lang="scss"></style>
