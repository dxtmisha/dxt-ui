<script setup lang="ts">
import { DxtTestWiki } from '@dxtmisha/test'
import { D1FeatureCard } from './index'
import { FeatureCardWikiStorybook } from './wiki'

// :component-import [!] System label / Системная метка
// :component-import [!] System label / Системная метка

defineOptions({
  name: 'D1FeatureCardAiWiki'
})
</script>

<template>
  <DxtTestWiki
    design="D1"
    :wiki="FeatureCardWikiStorybook"
    :component="D1FeatureCard"
  >
    <!-- :component-render [!] System label / Системная метка -->
    <!-- :component-render [!] System label / Системная метка -->
  </DxtTestWiki>
</template>

<style lang="scss"></style>
