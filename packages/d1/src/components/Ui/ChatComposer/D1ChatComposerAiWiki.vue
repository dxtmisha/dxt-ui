<script setup lang="ts">
import { DxtTestWiki } from '@dxtmisha/test'
import { D1ChatComposer } from './index'
import { ChatComposerWikiStorybook } from './wiki'

// :component-import [!] System label / Системная метка
// :component-import [!] System label / Системная метка

defineOptions({
  name: 'D1ChatComposerAiWiki'
})
</script>

<template>
  <DxtTestWiki
    design="D1"
    :wiki="ChatComposerWikiStorybook"
    :component="D1ChatComposer"
  >
    <!-- :component-render [!] System label / Системная метка -->
    <template #render="{ classDemo }">
    <div :class="classDemo.item">
  <D1ChatComposer quote-inline :quotes="[{ id: 'q1', text: 'Quoted context' }]" placeholder="Ask anything..."/>
</div>
    </template>
    <!-- :component-render [!] System label / Системная метка -->
  </DxtTestWiki>
</template>

<style lang="scss"></style>
