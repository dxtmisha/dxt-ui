<script setup lang="ts">
import { DxtTestWiki } from '@dxtmisha/test'
import { D1Footer } from './index'
import { FooterWikiStorybook } from './wiki'

// :component-import [!] System label / Системная метка
// :component-import [!] System label / Системная метка

defineOptions({
  name: 'D1FooterAiWiki'
})
</script>

<template>
  <DxtTestWiki
    design="D1"
    :wiki="FooterWikiStorybook"
    :component="D1Footer"
  >
    <!-- :component-render [!] System label / Системная метка -->
    <template #render="{ classDemo }">
    <div :class="classDemo.item">
  <D1Footer divider>© Company</D1Footer>
</div>
    </template>
    <!-- :component-render [!] System label / Системная метка -->
  </DxtTestWiki>
</template>

<style lang="scss"></style>
