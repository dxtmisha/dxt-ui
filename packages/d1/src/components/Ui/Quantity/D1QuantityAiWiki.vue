<script setup lang="ts">
import { DxtTestWiki } from '@dxtmisha/test'
import { D1Quantity } from './index'
import { QuantityWikiStorybook } from './wiki'

// :component-import [!] System label / Системная метка
// :component-import [!] System label / Системная метка

defineOptions({
  name: 'D1QuantityAiWiki'
})
</script>

<template>
  <DxtTestWiki
    design="D1"
    :wiki="QuantityWikiStorybook"
    :component="D1Quantity"
  >
    <!-- :component-render [!] System label / Системная метка -->
    <template #render="{ classDemo }">
    <div :class="classDemo.item">
  <D1Quantity :value="0" />
</div>
    </template>
    <!-- :component-render [!] System label / Системная метка -->
  </DxtTestWiki>
</template>

<style lang="scss"></style>
