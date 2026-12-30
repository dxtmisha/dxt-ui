<script setup lang="ts">
import { DxtTestWiki } from '@dxtmisha/test'
import { D1Video } from './index'
import { VideoWikiStorybook } from './wiki'

// :component-import [!] System label / Системная метка
// :component-import [!] System label / Системная метка

defineOptions({
  name: 'D1VideoAiWiki'
})
</script>

<template>
  <DxtTestWiki
    design="D1"
    :wiki="VideoWikiStorybook"
    :component="D1Video"
  >
    <!-- :component-render [!] System label / Системная метка -->
    <template #render="{ classDemo }">
    <div :class="classDemo.item">
  <D1Video src="https://example.com/demo.mp4" title="Video player" controls-mode="custom"/>
</div>
    </template>
    <!-- :component-render [!] System label / Системная метка -->
  </DxtTestWiki>
</template>

<style lang="scss"></style>
