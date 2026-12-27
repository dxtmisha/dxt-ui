<script setup lang="ts">
import { DxtTestWiki } from '@dxtmisha/test'
import { D1CarouselMultiple } from './index'
import { CarouselMultipleWikiStorybook } from './wiki'

// :component-import [!] System label / Системная метка
// :component-import [!] System label / Системная метка

defineOptions({
  name: 'D1CarouselMultipleAiWiki'
})
</script>

<template>
  <DxtTestWiki
    design="D1"
    :wiki="CarouselMultipleWikiStorybook"
    :component="D1CarouselMultiple"
  >
    <!-- :component-render [!] System label / Системная метка -->
    <template #render="{ args, classDemo }">
    <div :class="classDemo.item">
  <D1CarouselMultiple v-bind="args" :columns="3" :list="[{ value: 1 }, { value: 2 }, { value: 3 }, { value: 4 }, { value: 5 }]"/>
</div>
    </template>
    <!-- :component-render [!] System label / Системная метка -->
  </DxtTestWiki>
</template>

<style lang="scss"></style>
