<script setup lang="ts">
import { DxtTestWiki } from '@dxtmisha/test'
import { D1Carousel } from './index'
import { CarouselWikiStorybook } from './wiki'

// :component-import [!] System label / Системная метка
// :component-import [!] System label / Системная метка

defineOptions({
  name: 'D1CarouselAiWiki'
})
</script>

<template>
  <DxtTestWiki
    design="D1"
    :wiki="CarouselWikiStorybook"
    :component="D1Carousel"
  >
    <!-- :component-render [!] System label / Системная метка -->
    <template #render="{ args, classDemo }">
    <div :class="classDemo.item">
  <D1Carousel v-bind="args" :list="[{ value: 1 }, { value: 2 }, { value: 3 }]"/>
</div>
    </template>
    <!-- :component-render [!] System label / Системная метка -->
  </DxtTestWiki>
</template>

<style lang="scss"></style>
