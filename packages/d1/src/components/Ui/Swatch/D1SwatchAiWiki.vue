<script setup lang="ts">
import { DxtTestWiki } from '@dxtmisha/test'
import { D1Swatch } from './index'
import { SwatchWikiStorybook } from './wiki'

// :component-import [!] System label / Системная метка
// :component-import [!] System label / Системная метка

defineOptions({
  name: 'D1SwatchAiWiki'
})
</script>

<template>
  <DxtTestWiki
    design="D1"
    :wiki="SwatchWikiStorybook"
    :component="D1Swatch"
  >
    <!-- :component-render [!] System label / Системная метка -->
    <template #render="{ classDemo }">
    <div :class="classDemo.item">
  <D1Swatch label="Color" value="green" :items="[{ value: 'green', label: 'Green', color: '#16a34a' }, { value: 'blue', label: 'Blue', color: '#2563eb' }]" />
</div>
    </template>
    <!-- :component-render [!] System label / Системная метка -->
  </DxtTestWiki>
</template>

<style lang="scss"></style>
