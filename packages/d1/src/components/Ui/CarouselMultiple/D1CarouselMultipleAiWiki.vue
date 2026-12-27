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
  <D1CarouselMultiple
    v-bind="args"
    :columns="3"
    peek
    :list="[
      { image: 'https://picsum.photos/1200/700?random=101', imageAttrs: { alt: 'Slide 1' } },
      { image: 'https://picsum.photos/1200/700?random=102', imageAttrs: { alt: 'Slide 2' } },
      { image: 'https://picsum.photos/1200/700?random=103', imageAttrs: { alt: 'Slide 3' } },
      { image: 'https://picsum.photos/1200/700?random=104', imageAttrs: { alt: 'Slide 4' } },
      { image: 'https://picsum.photos/1200/700?random=105', imageAttrs: { alt: 'Slide 5' } }
    ]"
    style="width: 100%; height: 260px;"
  />
</div>
    </template>
    <!-- :component-render [!] System label / Системная метка -->
  </DxtTestWiki>
</template>

<style lang="scss"></style>
