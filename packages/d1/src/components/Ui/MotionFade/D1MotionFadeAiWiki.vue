<script setup lang="ts">
import { DxtTestWiki } from '@dxtmisha/test'
import { D1MotionFade } from './index'
import { MotionFadeWikiStorybook } from './wiki'

// :component-import [!] System label / Системная метка
// :component-import [!] System label / Системная метка

defineOptions({
  name: 'D1MotionFadeAiWiki'
})
</script>

<template>
  <DxtTestWiki
    design="D1"
    :wiki="MotionFadeWikiStorybook"
    :component="D1MotionFade"
  >
    <!-- :component-render [!] System label / Системная метка -->
    <!-- :component-render [!] System label / Системная метка -->
  </DxtTestWiki>
</template>

<style lang="scss"></style>
