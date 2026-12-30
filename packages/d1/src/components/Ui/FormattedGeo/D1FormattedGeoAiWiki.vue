<script setup lang="ts">
import { DxtTestWiki } from '@dxtmisha/test'
import { D1FormattedGeo } from './index'
import { FormattedGeoWikiStorybook } from './wiki'

// :component-import [!] System label / Системная метка
// :component-import [!] System label / Системная метка

defineOptions({
  name: 'D1FormattedGeoAiWiki'
})
</script>

<template>
  <DxtTestWiki
    design="D1"
    :wiki="FormattedGeoWikiStorybook"
    :component="D1FormattedGeo"
  >
    <!-- :component-render [!] System label / Системная метка -->
    <template #render="{ args, classDemo }">
    <div :class="classDemo.item">
  <D1FormattedGeo value="VN" language="en-US" v-bind="args"/>
</div>
    </template>
    <!-- :component-render [!] System label / Системная метка -->
  </DxtTestWiki>
</template>

<style lang="scss"></style>
